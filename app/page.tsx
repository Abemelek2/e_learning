import Link from "next/link";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { ArrowRight, BookOpen, Users, Trophy } from "lucide-react";

async function getFeaturedCourses() {
  return db.course.findMany({
    take: 3,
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
      enrollments: {
        _count: "desc",
      },
    },
  });
}

async function getStats() {
  const [totalStudents, totalCourses, totalTeachers] = await Promise.all([
    db.user.count({
      where: { role: "STUDENT" },
    }),
    db.course.count(),
    db.user.count({
      where: { role: "TEACHER" },
    }),
  ]);

  return {
    totalStudents,
    totalCourses,
    totalTeachers,
  };
}

export default async function Home() {
  try {
    const [user, featuredCourses, stats] = await Promise.all([
      getCurrentUser(),
      getFeaturedCourses(),
      getStats(),
    ]);

    return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="px-4 py-20 md:py-32 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container flex flex-col items-center text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Learn Without Limits
          </h1>
          <p className="text-xl text-muted-foreground max-w-[600px]">
            Access quality education from expert instructors. Start your learning journey today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {!user ? (
              <>
                <Link href="/register">
                  <Button size="lg">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg">
                    Sign In
                  </Button>
                </Link>
              </>
            ) : (
              <Link href="/dashboard">
                <Button size="lg">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="flex justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold">{stats.totalStudents}</h3>
              <p className="text-muted-foreground">Active Students</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold">{stats.totalCourses}</h3>
              <p className="text-muted-foreground">Total Courses</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-center">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold">{stats.totalTeachers}</h3>
              <p className="text-muted-foreground">Expert Teachers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Featured Courses</h2>
            <p className="text-muted-foreground mt-2">
              Explore our most popular courses
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course: any) => (
              <div
                key={course.id}
                className="group relative rounded-lg border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <p className="text-muted-foreground mb-4">
                  by {course.teacher.name}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {course._count.enrollments} students
                  </span>
                  <span className="font-semibold">
                    ${Number(course.price).toFixed(2)}
                  </span>
                </div>
                <Link
                  href={`/courses/${course.id}`}
                  className="absolute inset-0 rounded-lg"
                >
                  <span className="sr-only">View course</span>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/courses">
              <Button size="lg" variant="outline">
                View All Courses
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to Start Learning?
          </h2>
          <p className="text-primary-foreground/90 max-w-[600px] mx-auto">
            Join thousands of students and start your learning journey today.
          </p>
          {!user && (
            <Link href="/register">
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
              >
                Get Started Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </section>
    </main>
  );
  } catch (error) {
    console.error('Error in Home page:', error);
    // Render a simple fallback, or you can move this to a Client Component if you want interactivity
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Something went wrong</h1>
          <p className="text-muted-foreground">We're having trouble loading the page. Please try again later.</p>
        </div>
      </div>
    );
  }
}
