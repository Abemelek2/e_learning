import { router, adminProcedure, teacherProcedure } from "../trpc";
import { db } from "@/lib/db";

export const analyticsRouter = router({
  getOverallStats: adminProcedure.query(async () => {
    const [totalUsers, totalCourses, totalEnrollments] = await Promise.all([
      db.user.count(),
      db.course.count(),
      db.enrollment.count(),
    ]);

    const usersByRole = await db.user.groupBy({
      by: ['role'],
      _count: true,
    });

    return {
      totalUsers,
      totalCourses,
      totalEnrollments,
      usersByRole,
    };
  }),

  getCourseStats: teacherProcedure.query(async ({ ctx }) => {
    const courses = await db.course.findMany({
      where: {
        teacherId: ctx.user.id,
      },
      include: {
        _count: {
          select: {
            enrollments: true,
            modules: true,
          },
        },
        enrollments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return courses.map(course => ({
      id: course.id,
      title: course.title,
      enrollmentCount: course._count.enrollments,
      moduleCount: course._count.modules,
      students: course.enrollments.map(e => e.user),
    }));
  }),

  getStudentProgress: teacherProcedure.query(async ({ ctx }) => {
    const teacherCourses = await db.course.findMany({
      where: {
        teacherId: ctx.user.id,
      },
      include: {
        modules: {
          include: {
            lessons: {
              include: {
                progress: true,
              },
            },
          },
        },
        enrollments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return teacherCourses.map(course => ({
      courseId: course.id,
      courseTitle: course.title,
      studentProgress: course.enrollments.map(enrollment => {
        const totalLessons = course.modules.reduce(
          (acc, module) => acc + module.lessons.length,
          0
        );
        
        const completedLessons = course.modules.reduce(
          (acc, module) => acc + module.lessons.reduce(
            (acc2, lesson) => acc2 + (
              lesson.progress.some(p => p.userId === enrollment.user.id) ? 1 : 0
            ),
            0
          ),
          0
        );

        return {
          studentId: enrollment.user.id,
          studentName: enrollment.user.name,
          progress: totalLessons ? (completedLessons / totalLessons) * 100 : 0,
          completedLessons,
          totalLessons,
        };
      }),
    }));
  }),
});