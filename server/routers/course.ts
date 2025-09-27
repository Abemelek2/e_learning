import { z } from "zod";
import { router, protectedProcedure, teacherProcedure } from "../trpc";
import { db } from "@/lib/db";

export const courseRouter = router({
  create: teacherProcedure
    .input(
      z.object({
        title: z.string(),
        description: z.string(),
        price: z.number(),
        imageUrl: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await db.course.create({
        data: {
          ...input,
          teacherId: ctx.user.id,
        },
      });
    }),

  getAll: protectedProcedure.query(async () => {
    return await db.course.findMany({
      include: {
        teacher: {
          select: {
            name: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
          },
        },
      },
    });
  }),

  getById: protectedProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return await db.course.findUnique({
        where: { id: input },
        include: {
          modules: {
            include: {
              lessons: true,
            },
            orderBy: {
              order: 'asc',
            },
          },
          teacher: {
            select: {
              name: true,
            },
          },
        },
      });
    }),

  enroll: protectedProcedure
    .input(z.string())
    .mutation(async ({ input, ctx }) => {
      return await db.enrollment.create({
        data: {
          courseId: input,
          userId: ctx.user.id,
        },
      });
    }),
});