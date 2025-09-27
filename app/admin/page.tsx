import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CourseList } from "@/components/admin/course-list";
import { UserList } from "@/components/admin/user-list";
import { Stats } from "@/components/admin/stats";
import { getAdminDashboardData } from "@/lib/actions/admin.actions";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  try {
    const data = await getAdminDashboardData();

    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        <Tabs defaultValue="stats" className="w-full">
          <TabsList>
            <TabsTrigger value="stats">Stats</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
          </TabsList>
          <TabsContent value="stats">
            <Stats data={data.stats} />
          </TabsContent>
          <TabsContent value="users">
            <UserList users={data.users} />
          </TabsContent>
          <TabsContent value="courses">
            <CourseList courses={data.courses} />
          </TabsContent>
        </Tabs>
      </div>
    );
  } catch (error) {
    redirect("/login");
  }
}