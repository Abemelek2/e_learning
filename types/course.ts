import { LessonType, Role } from "@prisma/client";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  price: number | string;
  published: boolean;
  teacherId: string;
  teacher: {
    name: string;
  };
  modules: Module[];
  _count: {
    enrollments: number;
    modules: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Module {
  id: string;
  title: string;
  description?: string;
  order: number;
  courseId: string;
  lessons: Lesson[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  type: LessonType;
  content: any;
  order: number;
  moduleId: string;
  progress: Progress[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Progress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TeacherStats {
  totalStudents: number;
  totalCourses: number;
  totalModules: number;
  completionRate: number;
}

export interface CourseAnalytics {
  totalEnrollments: number;
  completionRate: number;
  averageProgress: number;
  studentProgress: {
    studentId: string;
    studentName: string;
    progress: number;
    completedLessons: number;
    totalLessons: number;
  }[];
}