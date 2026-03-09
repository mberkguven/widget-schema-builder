import * as React from "react";

import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-[#8ab4ff]/35 bg-[#143055]/55 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[#cfe6ff]",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
