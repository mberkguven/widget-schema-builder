import * as React from "react";

import { cn } from "@/lib/utils";

export type SelectOption = {
  label: string;
  value: string;
};

export interface SelectProps extends React.ComponentProps<"select"> {
  options: SelectOption[];
  placeholder?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border border-[#8ab4ff]/35 bg-[#10233d]/82 px-3 py-2 text-sm text-[#dbeafe] transition-colors outline-none ring-offset-[#0b1422] hover:border-[#8ab4ff]/80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#f59e0b] disabled:cursor-not-allowed disabled:opacity-50 [&_option]:bg-[#10233d] [&_option]:text-[#dbeafe]",
          className,
        )}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  },
);

Select.displayName = "Select";

export { Select };
