import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseForm } from "@/components/teacher/course-form";
import { getCourseById } from "@/lib/actions/course.actions";

interface CourseEditorPageProps {
  params: {
    courseId: string;
  };
}

export const metadata: Metadata = {
  title: "Edit Course | E-Learning Platform",
  description: "Edit your course content and settings",
};

export default async function CourseEditorPage({ params }: CourseEditorPageProps) {
  const course = await getCourseById(params.courseId);

  if (!course) {
    notFound();
  }

  return (
    <div className="container py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Edit Course
        </h1>
        <p className="text-sm text-muted-foreground">
          Make changes to your course content and settings
        </p>
      </div>
      <CourseForm 
        initialData={course}
      />
    </div>
  );
}