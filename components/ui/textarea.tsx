import * as React from "react";
import { cn } from "@/lib/utils/cn";
import { fieldBase } from "@/components/ui/input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        fieldBase,
        "flex min-h-[96px] px-3 py-2 leading-relaxed",
        className
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
