import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-16 w-full rounded-md border border-[#8ab4ff]/35 bg-[#10233d]/82 px-3 py-2 text-sm text-[#dbeafe] transition-colors outline-none placeholder:text-[#8ea7bf] ring-offset-[#0b1422] hover:border-[#8ab4ff]/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f59e0b] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
