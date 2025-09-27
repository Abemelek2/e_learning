import { CourseCard } from "./course-card";
import { Course } from "@/types/course";

interface TeacherCourseListProps {
  courses: Course[];
}

export function TeacherCourseList({ courses }: TeacherCourseListProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center p-8 border rounded-lg bg-background">
        <p className="text-muted-foreground">
          You haven&apos;t created any courses yet. Click &quot;Create Course&quot; to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
        />
      ))}
    </div>
  );
}