import React from 'react';
import { cn } from '@/utils/cn';

export const Input = React.forwardRef(({ className, type, label, error, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-nc-neutral-700">
          {label}
        </label>
      )}
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-sm border border-nc-neutral-200 bg-white px-3 py-2 text-sm placeholder:text-nc-neutral-400 focus:outline-none focus:ring-2 focus:ring-nc-ink-green focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-nc-signal-coral focus:ring-nc-signal-coral",
          className
        )}
        ref={ref}
        {...props}
      />
      {error && (
        <span className="text-xs text-nc-signal-coral">{error}</span>
      )}
    </div>
  );
});
Input.displayName = "Input";
