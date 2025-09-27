import { Card } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

interface StatsProps {
  data: {
    totalUsers: number;
    totalCourses: number;
    totalEnrollments: number;
    revenue: number;
    usersByRole: {
      role: string;
      _count: number;
    }[];
    recentActivity: {
      user: {
        name: string;
      };
      course: {
        title: string;
      };
      createdAt: string;
    }[];
  };
}

export const Stats = ({ data }: StatsProps) => {
  const chartData = data.usersByRole.map((item) => ({
    name: item.role,
    total: item._count,
  }));

  return (
    <div className="p-6">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Total Users
            </p>
            <p className="text-2xl font-bold">{data.totalUsers}</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Total Courses
            </p>
            <p className="text-2xl font-bold">{data.totalCourses}</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Total Enrollments
            </p>
            <p className="text-2xl font-bold">{data.totalEnrollments}</p>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </p>
            <p className="text-2xl font-bold">
              ${data.revenue.toLocaleString()}
            </p>
          </div>
        </Card>
      </div>

      <div className="mt-8 grid gap-4 grid-cols-1 md:grid-cols-2">
        <Card className="p-4">
          <div className="font-medium mb-4">Users by Role</div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Bar
                  dataKey="total"
                  fill="currentColor"
                  radius={[4, 4, 0, 0]}
                  className="fill-primary"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <div className="font-medium mb-4">Recent Activity</div>
          <div className="space-y-4">
            {data.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {activity.user.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Enrolled in {activity.course.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(activity.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};