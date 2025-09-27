import { Role } from "@prisma/client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
  BarChart
} from "lucide-react";

interface NavProps {
  role: Role;
}

const roleBasedLinks = {
  ADMIN: [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/courses", label: "Courses", icon: BookOpen },
    { href: "/admin/analytics", label: "Analytics", icon: BarChart },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ],
  TEACHER: [
    { href: "/teacher", label: "Dashboard", icon: LayoutDashboard },
    { href: "/teacher/courses", label: "My Courses", icon: BookOpen },
    { href: "/teacher/analytics", label: "Analytics", icon: BarChart },
    { href: "/teacher/settings", label: "Settings", icon: Settings },
  ],
  STUDENT: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/learning", label: "My Learning", icon: GraduationCap },
    { href: "/settings", label: "Settings", icon: Settings },
  ],
};

export function DashboardNav({ role }: NavProps) {
  const pathname = usePathname();
  const links = roleBasedLinks[role];

  return (
    <nav className="flex flex-col space-y-2 min-w-[240px] p-4 bg-background border-r">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-sm rounded-md transition-colors",
              pathname === link.href
                ? "bg-primary/10 text-primary"
                : "hover:bg-primary/5"
            )}
          >
            <Icon className="w-4 h-4" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}