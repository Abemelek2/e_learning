import { getCourses } from "@/lib/actions/course.actions";
import { CourseCard } from "./course-card";

export async function CourseList() {
  const courses = await getCourses();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          title={course.title}
          description={course.description}
          imageUrl={course.imageUrl}
          price={Number(course.price)}
          teacherName={course.teacher.name}
          enrollmentCount={course._count.enrollments}
          href={`/courses/${course.id}`}
        />
      ))}
    </div>
  );
}