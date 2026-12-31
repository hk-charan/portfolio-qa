import * as React from "react";
import { cn } from "@/lib/utils/cn";

const variants = {
  default: "border-border bg-bg-inset text-text-secondary",
  accent: "border-transparent bg-accent-soft text-accent",
  outline: "border-border bg-transparent text-text-secondary",
  success: "border-transparent bg-success-soft text-success",
  danger: "border-transparent bg-danger-soft text-danger",
  warning: "border-transparent bg-warning-soft text-warning",
};

export function Badge({
  className,
  variant = "default",
  dot = false,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 text-[11px] font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {props.children}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const v =
    status === "published"
      ? "success"
      : status === "archived"
        ? "outline"
        : "warning";
  return (
    <Badge variant={v} dot className="capitalize">
      {status}
    </Badge>
  );
}
