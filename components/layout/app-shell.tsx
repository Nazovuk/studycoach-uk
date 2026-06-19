import Link from "next/link";
import type { Session } from "next-auth";
import {
  BookOpen,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  MessageSquareText,
  NotebookPen,
  Settings,
  TrendingUp
} from "lucide-react";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/gcse", label: "GCSE", icon: BookOpen },
  { href: "/a-level", label: "A Level", icon: GraduationCap },
  { href: "/subjects", label: "Subjects", icon: ClipboardList },
  { href: "/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/mistakes", label: "Mistakes", icon: NotebookPen },
  { href: "/coach", label: "Coach", icon: MessageSquareText },
  { href: "/admin", label: "Admin", icon: Settings }
];

export function AppShell({
  children,
  user
}: {
  children: React.ReactNode;
  user: Session["user"];
}) {
  const visibleNavItems = navItems.filter((item) => item.href !== "/admin" || user.role === "ADMIN");

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-card px-4 py-5 lg:block">
        <div className="mb-8">
          <Link href="/dashboard" className="text-xl font-semibold tracking-tight">
            StudyCoach UK
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">GCSE to A-Level coaching</p>
        </div>
        <nav className="space-y-1">
          {visibleNavItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b bg-background/95 px-4 py-3 backdrop-blur md:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link href="/dashboard" className="font-semibold lg:hidden">
              StudyCoach UK
            </Link>
            <div className="hidden lg:block">
              <Badge className="bg-accent text-accent-foreground">Phase 1 MVP</Badge>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right text-sm sm:block">
                <p className="font-medium">{user.name ?? "Student"}</p>
                <p className="text-muted-foreground">{user.role.toLowerCase()}</p>
              </div>
              <SignOutButton />
            </div>
          </div>
          <nav className="mt-3 flex gap-2 overflow-x-auto lg:hidden">
            {visibleNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex shrink-0 items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
