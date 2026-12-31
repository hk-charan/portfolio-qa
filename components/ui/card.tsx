import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-bg-elevated text-text-primary shadow-card",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  title,
  description,
  actions,
  children,
}: {
  className?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4",
        className
      )}
    >
      {children ?? (
        <div className="min-w-0 space-y-0.5">
          {title && (
            <h2 className="text-sm font-semibold text-text-primary">{title}</h2>
          )}
          {description && (
            <p className="text-[13px] text-text-muted">{description}</p>
          )}
        </div>
      )}
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-5", className)} {...props} />;
}

export function CardFooter({
  className,
  hint,
  children,
}: {
  className?: string;
  hint?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 rounded-b-xl border-t border-border bg-bg-secondary/60 px-5 py-3",
        className
      )}
    >
      <p className="text-xs text-text-muted">{hint}</p>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}
