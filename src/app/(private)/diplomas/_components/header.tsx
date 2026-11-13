'use client'

import { cn } from '@/shared/lib/utils/tailwind-cn';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ReactNode } from 'react';

type HeaderPros = {
  label: string;
  className?: string;
  icon: ReactNode;
  isBack?: string;
};
export default function Header({ label, className, icon, isBack }: HeaderPros) {
    const route = useRouter();
    return (
        <header className="h-16 w-full flex justify-center items-center gap-2 my-6">
            {
                isBack && (<div className='flex justify-center items-center px-1 py-4 bg-blue-50 border border-blue-600 text-blue-700 cursor-pointer' onClick={() => route.push(isBack)}>
                    <ChevronLeft className="size-8"/>
                    </div>)
            }
            <div className={cn(' flex justify-start items-center gap-4 w-full h-16 bg-blue-600 px-4 text-3xl text-white', className)}>
                
                {/* Icon */}
                {icon}

                {/* label */}
                <h1 className="font-bold capitalize">{label}</h1>
            </div>
        </header>
    );
}