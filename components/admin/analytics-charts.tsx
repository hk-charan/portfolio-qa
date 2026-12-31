"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { EmptyState } from "@/components/ui/states";

export interface DailyTrafficPoint {
  date: string;
  views: number;
}

export function AnalyticsCharts({ data }: { data: DailyTrafficPoint[] }) {
  if (!data || data.length === 0) {
    return (
      <EmptyState
        icon={BarChart3}
        title="No traffic recorded yet"
        description="Page views across your public portfolio routes will appear here automatically."
        className="h-64 py-8"
      />
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="instrumentAccentFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.28} />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            strokeDasharray="3 3"
            stroke="var(--border)"
          />
          <XAxis
            dataKey="date"
            tick={{
              fontSize: 11,
              fill: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}
            axisLine={false}
            tickLine={false}
            dy={6}
          />
          <YAxis
            allowDecimals={false}
            tick={{
              fontSize: 11,
              fill: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ stroke: "var(--border-strong)", strokeWidth: 1 }}
            contentStyle={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-strong)",
              borderRadius: "0.625rem",
              boxShadow: "var(--sh-pop)",
              fontSize: "12px",
              color: "var(--text-primary)",
            }}
            labelStyle={{
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              marginBottom: "2px",
            }}
            itemStyle={{
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
              fontWeight: 600,
              padding: 0,
            }}
          />
          <Area
            type="monotone"
            dataKey="views"
            name="Views"
            stroke="var(--accent)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#instrumentAccentFill)"
            activeDot={{
              r: 4,
              fill: "var(--accent)",
              stroke: "var(--bg-elevated)",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
