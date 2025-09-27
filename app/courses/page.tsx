import { Suspense } from "react";
import { Metadata } from "next";
import { CourseList } from "@/components/course/course-list";
import { CourseFilters } from "@/components/course/course-filters";
import { PageHeader } from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Courses | E-Learning Platform",
  description: "Browse our selection of courses",
};

export default function CoursesPage() {
  return (
    <div className="container py-8">
      <PageHeader
        heading="Courses"
        description="Browse and enroll in our wide selection of courses"
      />
      <div className="mt-8 grid grid-cols-4 gap-8">
        <aside>
          <CourseFilters />
        </aside>
        <div className="col-span-3">
          <Suspense fallback={<CourseListSkeleton />}>
            <CourseList />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

function CourseListSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="aspect-video w-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}