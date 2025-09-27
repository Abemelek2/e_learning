import { Metadata } from "next";
import { getTeacherCourses } from "@/lib/actions/course.actions";
import { TeacherCourseList } from "@/components/teacher/course-list";
import { TeacherStats } from "@/components/teacher/stats";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Teacher Dashboard | E-Learning Platform",
  description: "Manage your courses and track student progress",
};

export default async function TeacherDashboardPage() {
  const { courses, stats } = await getTeacherCourses();

  return (
    <div className="container py-8 space-y-8">
      <PageHeader
        heading="Teacher Dashboard"
        description="Manage your courses and track student progress"
      >
        <Button asChild>
          <Link href="/teacher/courses/new">
            <PlusCircle className="h-4 w-4 mr-2" />
            Create Course
          </Link>
        </Button>
      </PageHeader>

      <TeacherStats stats={stats} />
      
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Your Courses</h2>
        <TeacherCourseList courses={courses} />
      </div>
    </div>
  );
}