import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#f59e0b]",
  {
    variants: {
      variant: {
        default:
          "bg-[#f59e0b] text-[#111827] shadow-sm hover:bg-[#fbbf24] ring-offset-[#0b1422]",
        secondary:
          "bg-[#1d3550] text-[#e8f2ff] shadow-sm hover:bg-[#274664] ring-offset-[#0b1422]",
        outline:
          "border border-[#8ab4ff]/45 bg-[#12233c]/70 text-[#dbeafe] hover:bg-[#18304f] ring-offset-[#0b1422]",
        ghost:
          "text-[#cfe3ff] hover:bg-[#17314f] hover:text-[#f0f7ff] ring-offset-[#0b1422]",
        destructive:
          "bg-[#b42318] text-white shadow-sm hover:bg-[#912018] ring-offset-[#0b1422]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
