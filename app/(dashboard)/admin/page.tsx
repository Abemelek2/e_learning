import { Metadata } from "next";
import { AdminStats } from "@/components/admin/stats";
import { UserList } from "@/components/admin/user-list";
import { CourseList } from "@/components/admin/course-list";
import { PageHeader } from "@/components/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAdminDashboardData } from "@/lib/actions/admin.actions";

export const metadata: Metadata = {
  title: "Admin Dashboard | E-Learning Platform",
  description: "Platform management and analytics",
};

export default async function AdminDashboardPage() {
  const { stats, users, courses } = await getAdminDashboardData();

  return (
    <div className="container py-8 space-y-8">
      <PageHeader
        heading="Admin Dashboard"
        description="Manage users, courses, and view platform analytics"
      />

      <AdminStats stats={stats} />

      <Tabs defaultValue="users">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
        </TabsList>
        <TabsContent value="users" className="mt-6">
          <UserList users={users} />
        </TabsContent>
        <TabsContent value="courses" className="mt-6">
          <CourseList courses={courses} />
        </TabsContent>
      </Tabs>
    </div>
  );
}