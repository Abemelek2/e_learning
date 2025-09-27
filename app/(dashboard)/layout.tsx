import { UserRole } from "@prisma/client";
import { DashboardNav } from "@/components/nav/dashboard-nav";
import { auth } from "@/lib/auth/auth";
import { redirect } from "next/navigation";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen">
      <DashboardNav role={session.user.role as UserRole} />
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  );
}