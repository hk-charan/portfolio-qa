import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  AnalyticsCharts,
  type DailyTrafficPoint,
} from "@/components/admin/analytics-charts";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Alert, EmptyState } from "@/components/ui/states";
import {
  Eye,
  Users,
  FolderGit2,
  FileText,
  Mail,
  ArrowUpRight,
  Globe,
} from "lucide-react";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  if (!supabase) {
    return (
      <Card>
        <CardHeader
          title="Admin Dashboard"
          description="Supabase connection required to load live metrics."
        />
        <CardContent>
          <Alert variant="warning">
            Supabase is not configured. Add your environment variables in{" "}
            <code className="font-mono text-xs">.env.local</code>.
          </Alert>
        </CardContent>
      </Card>
    );
  }

  const [
    { count: totalViews },
    { count: uniqueVisitors },
    { data: projects },
    { data: posts },
    { count: unreadMessages },
    { data: recentPageViews },
  ] = await Promise.all([
    supabase.from("page_views").select("*", { count: "exact", head: true }),
    supabase
      .from("visitor_sessions")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("projects")
      .select("id, title, slug, status, view_count")
      .order("view_count", { ascending: false }),
    supabase
      .from("blog_posts")
      .select("id, title, slug, status, view_count")
      .order("view_count", { ascending: false }),
    supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("is_read", false),
    supabase
      .from("page_views")
      .select("path, created_at")
      .order("created_at", { ascending: false })
      .limit(500),
  ]);

  const publishedProjects =
    projects?.filter((p) => p.status === "published").length ?? 0;
  const draftProjects =
    projects?.filter((p) => p.status === "draft").length ?? 0;

  const publishedPosts =
    posts?.filter((p) => p.status === "published").length ?? 0;
  const draftPosts = posts?.filter((p) => p.status === "draft").length ?? 0;

  // Group page views by date for chart
  const viewsByDate = new Map<string, number>();
  const pathCounts = new Map<string, number>();

  for (const pv of recentPageViews ?? []) {
    const day = pv.created_at.slice(0, 10);
    viewsByDate.set(day, (viewsByDate.get(day) ?? 0) + 1);
    pathCounts.set(pv.path, (pathCounts.get(pv.path) ?? 0) + 1);
  }

  const chartData: DailyTrafficPoint[] = Array.from(viewsByDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([date, views]) => ({ date: date.slice(5), views }));

  const topPages = Array.from(pathCounts.entries())
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);

  const stats = [
    {
      label: "Total Page Views",
      value: totalViews ?? 0,
      sub: `${uniqueVisitors ?? 0} unique sessions`,
      icon: Eye,
    },
    {
      label: "Unique Visitors",
      value: uniqueVisitors ?? 0,
      sub: "First-party session count",
      icon: Users,
    },
    {
      label: "Projects",
      value: projects?.length ?? 0,
      sub: `${publishedProjects} published · ${draftProjects} drafts`,
      icon: FolderGit2,
      href: "/admin/projects",
    },
    {
      label: "Blog Posts",
      value: posts?.length ?? 0,
      sub: `${publishedPosts} published · ${draftPosts} drafts`,
      icon: FileText,
      href: "/admin/blog",
    },
    {
      label: "Unread Messages",
      value: unreadMessages ?? 0,
      sub: "Contact inbox",
      icon: Mail,
      href: "/admin/messages",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Live portfolio metrics, content status, and first-party traffic analytics.
          </p>
        </div>
        <Badge variant="accent" dot>
          First-party telemetry
        </Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const card = (
            <Card
              className={
                stat.href
                  ? "h-full transition-colors hover:border-border-strong"
                  : "h-full"
              }
            >
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-text-muted">
                    {stat.label}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-bg-inset text-accent">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-3 font-mono text-2xl font-semibold tracking-tight tabular-nums text-text-primary">
                  {stat.value.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-text-muted">{stat.sub}</p>
              </CardContent>
            </Card>
          );
          return stat.href ? (
            <Link key={stat.label} href={stat.href} className="block">
              {card}
            </Link>
          ) : (
            <div key={stat.label}>{card}</div>
          );
        })}
      </div>

      {/* Chart + Top Pages */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader
            title="Views Over Time"
            description="Daily page views across the last 14 active days"
          />
          <CardContent>
            <AnalyticsCharts data={chartData} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader
            title="Most Visited Pages"
            description="Top routes from recent traffic"
          />
          <CardContent className="p-0">
            {topPages.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  icon={Globe}
                  title="No page views yet"
                  description="Visited routes will be ranked here once traffic arrives."
                  className="py-8"
                />
              </div>
            ) : (
              <div className="divide-y divide-border">
                {topPages.map(([path, count]) => (
                  <div
                    key={path}
                    className="flex items-center justify-between gap-3 px-5 py-3 text-sm transition-colors hover:bg-bg-inset/50"
                  >
                    <span className="truncate font-mono text-xs text-text-primary">
                      {path}
                    </span>
                    <Badge variant="default" className="font-mono tabular-nums">
                      {count}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Projects & Posts */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader
            title="Project Views"
            description="Ranked by total views"
            actions={
              <Link
                href="/admin/projects"
                className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-colors hover:text-accent"
              >
                <span>Manage</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <CardContent className="p-0">
            {!projects || projects.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  icon={FolderGit2}
                  title="No projects created yet"
                  description="Create your first project to track views here."
                  className="py-8"
                />
              </div>
            ) : (
              <div className="divide-y divide-border">
                {projects.slice(0, 5).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-bg-inset/50"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="truncate text-[13px] font-medium text-text-primary">
                        {p.title}
                      </span>
                      <StatusBadge status={p.status} />
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-text-muted">
                      {p.view_count} views
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Blog Views"
            description="Ranked by total views"
            actions={
              <Link
                href="/admin/blog"
                className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-colors hover:text-accent"
              >
                <span>Manage</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <CardContent className="p-0">
            {!posts || posts.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  icon={FileText}
                  title="No blog posts created yet"
                  description="Publish an article to track reader views here."
                  className="py-8"
                />
              </div>
            ) : (
              <div className="divide-y divide-border">
                {posts.slice(0, 5).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-bg-inset/50"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="truncate text-[13px] font-medium text-text-primary">
                        {p.title}
                      </span>
                      <StatusBadge status={p.status} />
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-text-muted">
                      {p.view_count} views
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
