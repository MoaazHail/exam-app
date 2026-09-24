'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/shared/lib/utils/tailwind-cn';

type SidebarShellProps = {
  logo: React.ReactNode;
  children: React.ReactNode;
};

export default function SidebarShell({ logo, children }: SidebarShellProps) {
  // State
  const [open, setOpen] = useState(false);

  // Navigation
  const pathname = usePathname();

  // Close the drawer after navigating
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close the drawer on Escape
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      {/* Mobile Topbar */}
      <div className="md:hidden fixed top-0 inset-x-0 z-40 h-16 flex justify-between items-center px-4 bg-blue-50 border-b border-blue-100">
        <div className="w-28">{logo}</div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="p-2 text-blue-600 hover:bg-blue-100 transition-colors"
        >
          <Menu className="size-6" />
        </button>
      </div>

      {/* Overlay */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          'md:hidden fixed inset-0 z-40 bg-black/40 transition-opacity',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none',
        )}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] md:w-64 bg-blue-50 transition-transform duration-300 md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="md:hidden absolute top-4 right-4 p-1 text-gray-500 hover:text-blue-600 transition-colors"
        >
          <X className="size-5" />
        </button>

        {children}
      </aside>
    </>
  );
}
