'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/lib/utils/tailwind-cn';

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  danger?: boolean;
  className?: string;
};

export default function NavLink({ href, children, danger, className }: NavLinkProps) {
  // Navigation
  const pathname = usePathname();

  // The dashboard root only matches exactly, other links match their sub routes too
  const isActive = href === '/dashboard' ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'flex items-center gap-2.5 p-4 text-sm border transition-colors',
        isActive
          ? 'bg-blue-100 border-blue-500 text-blue-700'
          : 'border-transparent text-gray-500 hover:bg-blue-100/60 hover:text-blue-600',
        danger && 'bg-red-100 border-red-500 text-red-700',
        className
      )}
    >
      {children}
    </Link>
  );
}
