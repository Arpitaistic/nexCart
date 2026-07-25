import React from 'react';
import { cn } from '@/utils/cn';

function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "border-transparent bg-nc-neutral-900 text-white hover:bg-nc-neutral-800",
    secondary: "border-transparent bg-nc-neutral-100 text-nc-neutral-900 hover:bg-nc-neutral-200",
    outline: "text-nc-neutral-900 border-nc-neutral-200",
    success: "border-transparent bg-nc-success text-white hover:bg-opacity-90",
    danger: "border-transparent bg-nc-signal-coral text-white hover:bg-opacity-90",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
