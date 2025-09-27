'use server';

import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getAdminDashboardData() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'ADMIN') {
    redirect('/login');
  }

  const [users, courses, stats] = await Promise.all([
    getUsers(),
    getAllCourses(),
    getAdminStats(),
  ]);

  return {
    users,
    courses,
    stats,
  };
}

async function getUsers() {
  return db.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      _count: {
        select: {
          enrollments: true,
          courses: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

async function getAllCourses() {
  return db.course.findMany({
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
      createdAt: 'desc',
    },
  });
}

async function getAdminStats() {
  const [
    totalUsers,
    totalCourses,
    totalEnrollments,
    usersByRole,
    recentActivity,
  ] = await Promise.all([
    db.user.count(),
    db.course.count(),
    db.enrollment.count(),
    db.user.groupBy({
      by: ['role'],
      _count: true,
    }),
    getRecentActivity(),
  ]);

  const revenue = await calculateTotalRevenue();

  return {
    totalUsers,
    totalCourses,
    totalEnrollments,
    revenue,
    usersByRole,
    recentActivity,
  };
}

async function calculateTotalRevenue() {
  const enrollments = await db.enrollment.findMany({
    include: {
      course: {
        select: {
          price: true,
        },
      },
    },
  });

  return enrollments.reduce((total: number, enrollment: { course: { price: number | string } }) => {
    return total + Number(enrollment.course.price);
  }, 0);
}

async function getRecentActivity() {
  const activity = await db.enrollment.findMany({
    take: 5,
    include: {
      user: {
        select: {
          name: true,
        },
      },
      course: {
        select: {
          title: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return activity;
}

export async function updateUserRole(userId: string, role: string) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  await db.user.update({
    where: { id: userId },
    data: { role },
  });

  revalidatePath('/admin');
}

export async function deleteUser(userId: string) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  await db.user.delete({
    where: { id: userId },
  });

  revalidatePath('/admin');
}

export async function deleteCourse(courseId: string) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  await db.course.delete({
    where: { id: courseId },
  });

  revalidatePath('/admin');
}