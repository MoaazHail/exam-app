import * as React from 'react';

import { cn } from '@/shared/lib/utils/tailwind-cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean | false;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, error, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-10 w-full border border-gray-200 bg-background px-2.5 py-3.5 text-base ring-offset-blue-600 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        error &&
          'border-2 border-red-600 ring-offset-red-600 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-red-600 focus-visible:ring-offset-0',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };
