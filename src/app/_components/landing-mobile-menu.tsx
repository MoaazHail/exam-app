'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { LANDING_NAV_LINKS } from '../_constants/landing.constant';

export default function LandingMobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </Button>

      {open && (
        <ul className="absolute inset-x-0 top-16 flex flex-col gap-1 border-b bg-background p-4 text-sm font-medium shadow-md">
          {LANDING_NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 hover:bg-accent hover:text-blue-600 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
