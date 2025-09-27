'use server';

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Course } from "@/types/course";

export async function getCourses() {
  return db.course.findMany({
    where: {
      published: true,
    },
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
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function getCourseById(id: string) {
  return db.course.findUnique({
    where: { id },
    include: {
      teacher: {
        select: {
          name: true,
          email: true,
        },
      },
      modules: {
        include: {
          lessons: true,
        },
        orderBy: {
          order: 'asc',
        },
      },
      _count: {
        select: {
          enrollments: true,
        },
      },
    },
  });
}

export async function enrollInCourse(courseId: string) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Authentication required');
  }

  const enrollment = await db.enrollment.create({
    data: {
      userId: user.id,
      courseId,
    },
  });

  revalidatePath(`/courses/${courseId}`);
  return enrollment;
}

export async function updateCourseProgress(lessonId: string, completed: boolean) {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error('Authentication required');
  }

  const progress = await db.progress.upsert({
    where: {
      userId_lessonId: {
        userId: user.id,
        lessonId,
      },
    },
    update: {
      completed,
    },
    create: {
      userId: user.id,
      lessonId,
      completed,
    },
  });

  revalidatePath('/dashboard');
  return progress;
}

export async function getTeacherCourses() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const courses = await db.course.findMany({
    where: {
      teacherId: user.id,
    },
    include: {
      teacher: {
        select: {
          name: true,
        },
      },
      _count: {
        select: {
          enrollments: true,
          modules: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const stats = await getTeacherStats(user.id);

  return {
    courses,
    stats,
  };
}

async function getTeacherStats(teacherId: string) {
  const coursesWithStats = await db.course.findMany({
    where: {
      teacherId,
    },
    include: {
      _count: {
        select: {
          enrollments: true,
          modules: true,
        },
      },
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
          user: true,
        },
      },
    },
  });

  const totalStudents = coursesWithStats.reduce(
    (acc, course) => acc + course._count.enrollments,
    0
  );

  const totalModules = coursesWithStats.reduce(
    (acc, course) => acc + course._count.modules,
    0
  );

  let totalCompletedLessons = 0;
  let totalLessons = 0;

  coursesWithStats.forEach((course) => {
    course.modules.forEach((module) => {
      module.lessons.forEach((lesson) => {
        totalLessons++;
        if (lesson.progress.length > 0) {
          totalCompletedLessons++;
        }
      });
    });
  });

  return {
    totalStudents,
    totalCourses: coursesWithStats.length,
    totalModules,
    completionRate: totalLessons ? (totalCompletedLessons / totalLessons) * 100 : 0,
  };
}

export async function createCourse(data: Partial<Course>) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const course = await db.course.create({
    data: {
      ...data,
      teacherId: user.id,
    } as any,
  });

  revalidatePath("/teacher");
  return course;
}

export async function updateCourse(courseId: string, data: Partial<Course>) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const course = await db.course.update({
    where: {
      id: courseId,
      teacherId: user.id,
    },
    data: data as any,
  });

  revalidatePath(`/teacher/courses/${courseId}`);
  return course;
}

export async function publishCourse(courseId: string) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const course = await db.course.findUnique({
    where: {
      id: courseId,
      teacherId: user.id,
    },
    include: {
      modules: {
        include: {
          lessons: true,
        },
      },
    },
  });

  if (!course) throw new Error("Course not found");
  if (course.modules.length === 0) throw new Error("Cannot publish course without modules");
  
  const hasEmptyModules = course.modules.some(module => module.lessons.length === 0);
  if (hasEmptyModules) throw new Error("All modules must have at least one lesson");

  await db.course.update({
    where: {
      id: courseId,
      teacherId: user.id,
    },
    data: {
      published: true,
    },
  });

  revalidatePath(`/teacher/courses/${courseId}`);
}