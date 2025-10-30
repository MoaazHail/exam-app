'use client';

import { useState } from 'react';
import { Input } from '../ui/input';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { cn } from '@/lib/utils/tailwind-cn';

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}
export default function PasswordInput({ error }: PasswordInputProps) {
  // States
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Functions
  function showPasswordToggle() {
    setShowPassword(!showPassword);
  }
  if (showPassword) {
    return (
      <div className=" relative w-full">
        <Input type="text" error={error} className=" pr-7" />
        <EyeOffIcon
          className={cn(
            ' absolute bottom-3 right-2 cursor-pointer size-5 hover:bg-gray-100 hover:rounded-lg text-gray-400',
            error && 'text-red-600'
          )}
          onClick={() => showPasswordToggle()}
        />
      </div>
    );
  } else {
    return (
      <div className=" relative w-full">
        <Input type="password" error={error} className=" pr-7" />
        <EyeIcon
          className={cn(
            ' absolute bottom-3 right-2 cursor-pointer size-5 hover:bg-gray-100 hover:rounded-lg text-gray-400',
            error && 'text-red-600'
          )}
          onClick={() => showPasswordToggle()}
        />
      </div>
    );
  }
}
