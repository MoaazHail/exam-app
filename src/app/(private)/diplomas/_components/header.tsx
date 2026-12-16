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
        <header className="min-h-16 w-full flex justify-center items-stretch gap-2 my-4 md:my-6">
            {
                isBack && (
                    <button
                        type="button"
                        aria-label="Go back"
                        className='flex shrink-0 justify-center items-center px-1 bg-blue-50 border border-blue-600 text-blue-700 cursor-pointer'
                        onClick={() => route.push(isBack)}
                    >
                        <ChevronLeft className="size-6 md:size-8"/>
                    </button>
                )
            }
            <div className={cn('flex justify-start items-center gap-3 md:gap-4 w-full min-w-0 min-h-16 bg-blue-600 px-4 py-3 text-xl sm:text-2xl md:text-3xl text-white', className)}>

                {/* Icon */}
                <span className="shrink-0 [&_svg]:size-6 md:[&_svg]:size-8">{icon}</span>

                {/* label */}
                <h1 className="font-bold capitalize min-w-0 break-words">{label}</h1>
            </div>
        </header>
    );
}
