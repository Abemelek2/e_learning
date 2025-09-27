import { Suspense } from "react";
import { CourseSidebar } from "@/components/course/course-sidebar";
import { getCourseWithProgress } from "@/lib/actions/course.actions";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";

interface CourseLayoutProps {
  children: React.ReactNode;
  params: {
    courseId: string;
  };
}

export default async function CourseLayout({
  children,
  params: { courseId },
}: CourseLayoutProps) {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const course = await getCourseWithProgress({
    courseId,
    userId: session.user.id,
  });

  if (!course) {
    redirect("/courses");
  }

  const modules = course.modules.map(module => ({
    ...module,
    lessons: module.lessons.map(lesson => ({
      ...lesson,
      completed: lesson.progress.some(p => p.userId === session.user.id),
    })),
  }));

  return (
    <div className="h-[calc(100vh-4rem)] flex">
      <CourseSidebar 
        modules={modules}
        courseId={courseId}
      />
      <main className="flex-1 overflow-y-auto">
        <Suspense fallback={<div>Loading...</div>}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}