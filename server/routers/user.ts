import { z } from "zod";
import { router, adminProcedure, protectedProcedure } from "../trpc";
import { db } from "@/lib/db";
import { hash } from "bcryptjs";

export const userRouter = router({
  create: adminProcedure
    .input(
      z.object({
        name: z.string(),
        email: z.string().email(),
        password: z.string().min(6),
        role: z.enum(["ADMIN", "TEACHER", "STUDENT"]),
      })
    )
    .mutation(async ({ input }) => {
      const hashedPassword = await hash(input.password, 12);
      
      return await db.user.create({
        data: {
          ...input,
          password: hashedPassword,
        },
      });
    }),

  getAll: adminProcedure.query(async () => {
    return await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
  }),

  getProfile: protectedProcedure.query(async ({ ctx }) => {
    return await db.user.findUnique({
      where: { id: ctx.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        enrollments: {
          include: {
            course: true,
          },
        },
      },
    });
  }),

  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().optional(),
        email: z.string().email().optional(),
        currentPassword: z.string().optional(),
        newPassword: z.string().min(6).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const data: any = {};
      
      if (input.name) data.name = input.name;
      if (input.email) data.email = input.email;
      
      if (input.currentPassword && input.newPassword) {
        const user = await db.user.findUnique({
          where: { id: ctx.user.id },
        });
        
        const isValid = await compare(input.currentPassword, user!.password);
        if (!isValid) {
          throw new Error("Invalid current password");
        }
        
        data.password = await hash(input.newPassword, 12);
      }
      
      return await db.user.update({
        where: { id: ctx.user.id },
        data,
      });
    }),
});