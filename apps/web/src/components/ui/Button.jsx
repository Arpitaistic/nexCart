'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

export const Button = React.forwardRef(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-sm';

    const variants = {
      primary: 'bg-nc-ink-green text-white hover:bg-opacity-90 focus:ring-nc-ink-green',
      secondary: 'bg-nc-neutral-100 text-nc-ink-green hover:bg-nc-neutral-200 focus:ring-nc-neutral-200',
      outline: 'border-2 border-nc-ink-green text-nc-ink-green hover:bg-nc-neutral-50 focus:ring-nc-ink-green',
      ghost: 'bg-transparent text-nc-ink-green hover:bg-nc-neutral-100 focus:ring-nc-neutral-100',
      danger: 'bg-nc-signal-coral text-white hover:bg-opacity-90 focus:ring-nc-signal-coral',
    };

    const sizes = {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 py-2',
      lg: 'h-12 px-6 text-lg',
      icon: 'h-10 w-10',
    };

    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
