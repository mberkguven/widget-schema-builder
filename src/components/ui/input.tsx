import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-[#8ab4ff]/35 bg-[#10233d]/82 px-3 py-2 text-sm text-[#dbeafe] transition-colors outline-none ring-offset-[#0b1422] file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#dbeafe] placeholder:text-[#8ea7bf] hover:border-[#8ab4ff]/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f59e0b] disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
