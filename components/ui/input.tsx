import * as React from "react";
import { cn } from "@/lib/utils/cn";

export const fieldBase =
  "w-full rounded-lg border border-border bg-bg-elevated text-sm text-text-primary shadow-card placeholder:text-text-muted transition-[border-color,box-shadow] hover:border-border-strong focus-visible:outline-none focus-visible:border-accent focus-visible:ring-3 focus-visible:ring-accent/15 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/15";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(fieldBase, "flex h-9 px-3", className)}
      {...props}
    />
  );
});
Input.displayName = "Input";
