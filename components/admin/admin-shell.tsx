"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Wrench,
  FolderGit2,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  Share2,
  Phone,
  Mail,
  FileCheck,
  Bot,
  Search,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Portfolio",
    items: [
      { href: "/admin/profile", label: "Profile", icon: User },
      { href: "/admin/skills", label: "Skills", icon: Wrench },
      { href: "/admin/projects", label: "Projects", icon: FolderGit2 },
      { href: "/admin/experience", label: "Experience", icon: Briefcase },
      { href: "/admin/education", label: "Education", icon: GraduationCap },
      { href: "/admin/certifications", label: "Certifications", icon: Award },
    ],
  },
  {
    label: "Content & Growth",
    items: [
      { href: "/admin/blog", label: "Blog", icon: FileText },
      { href: "/admin/social-links", label: "Social Links", icon: Share2 },
      { href: "/admin/contact-details", label: "Contact Details", icon: Phone },
      { href: "/admin/messages", label: "Messages", icon: Mail },
      { href: "/admin/resume", label: "Resume", icon: FileCheck },
    ],
  },
  {
    label: "Configuration",
    items: [
      { href: "/admin/chatbot-settings", label: "Chatbot Settings", icon: Bot },
      { href: "/admin/seo", label: "SEO Settings", icon: Search },
      { href: "/admin/site-settings", label: "Site Settings", icon: Settings },
    ],
  },
];

function findActiveNav(pathname: string): {
  group: string;
  item: NavItem;
} {
  for (const group of ADMIN_NAV_GROUPS) {
    for (const item of group.items) {
      const isActive =
        item.href === "/admin"
          ? pathname === "/admin"
          : pathname.startsWith(item.href);
      if (isActive) {
        return { group: group.label, item };
      }
    }
  }
  return { group: "Overview", item: ADMIN_NAV_GROUPS[0].items[0] };
}

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeNav = findActiveNav(pathname);
  const userInitial = userEmail?.trim().charAt(0).toUpperCase() || "A";

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-bg-elevated">
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        <Link
          href="/admin"
          onClick={() => setSidebarOpen(false)}
          className="transition-opacity hover:opacity-85"
        >
          <BrandLogo name="Charan" badge="CMS" />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-bg-inset hover:text-text-primary lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav
        aria-label="Admin navigation"
        className="scroll-thin flex-1 space-y-5 overflow-y-auto px-3 py-4"
      >
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150",
                      isActive
                        ? "bg-bg-inset font-medium text-text-primary"
                        : "text-text-secondary hover:bg-bg-inset/60 hover:text-text-primary"
                    )}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-accent"
                      />
                    )}
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isActive
                          ? "text-accent"
                          : "text-text-muted group-hover:text-text-secondary"
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-3 space-y-2.5">
        <div className="flex items-center gap-2.5 rounded-lg border border-border bg-bg-secondary/60 px-2.5 py-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-bg-elevated border border-border font-mono text-xs font-semibold text-text-primary">
            {userInitial}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-text-primary">
              {userEmail}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
              Administrator
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="w-full justify-start text-text-secondary hover:bg-danger-soft hover:text-danger"
          aria-label="Sign out"
          title="Sign out"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign out</span>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-bg-primary text-text-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-border bg-bg-elevated lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-60 border-r border-border bg-bg-elevated shadow-pop">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-border bg-bg-primary/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-bg-elevated text-text-primary shadow-card transition-colors hover:border-border-strong hover:bg-bg-inset lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="flex min-w-0 items-center gap-2 text-[13px]">
              <span className="hidden text-text-muted sm:inline">
                {activeNav.group}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-border-strong sm:inline"
              >
                /
              </span>
              <span className="truncate font-medium text-text-primary">
                {activeNav.item.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-bg-elevated px-2.5 text-xs font-medium text-text-secondary shadow-card transition-colors hover:border-border-strong hover:bg-bg-inset hover:text-text-primary"
            >
              <span>View site</span>
              <ExternalLink className="h-3 w-3 text-text-muted" />
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
