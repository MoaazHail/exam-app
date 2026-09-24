'use client';

import * as React from 'react';
import { Input } from './input';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { cn } from '@/shared/lib/utils/tailwind-cn';

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(({ error, className, ...props }, ref) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="relative w-full">
      <Input
        {...props}
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        error={error}
        className={cn('pr-8', className)}
      />

      {showPassword ? (
        <EyeOffIcon
          onClick={() => setShowPassword(false)}
          className={cn(
            'absolute bottom-3 right-2 cursor-pointer size-5 text-gray-400 hover:bg-gray-100 hover:rounded-lg',
            error && 'text-red-600'
          )}
        />
      ) : (
        <EyeIcon
          onClick={() => setShowPassword(true)}
          className={cn(
            'absolute bottom-3 right-2 cursor-pointer size-5 text-gray-400 hover:bg-gray-100 hover:rounded-lg',
            error && 'text-red-600'
          )}
        />
      )}
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
