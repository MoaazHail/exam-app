import Link from 'next/link';
import { FolderCode } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { AUTH_URL, PUBLIC_URL } from '@/shared/lib/constants/pages.constants';
import { LANDING_NAV_LINKS } from '../_constants/landing.constant';
import LandingMobileMenu from './landing-mobile-menu';

export default function LandingNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <nav className="container flex items-center justify-between h-16">
        <Link href={PUBLIC_URL.HOME} className="flex items-center gap-2.5 text-blue-600">
          <FolderCode className="size-8" />
          <span className="font-semibold text-xl capitalize">Exam App</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {LANDING_NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-blue-600 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href={AUTH_URL.LOGIN}>Log in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href={AUTH_URL.REGISTER}>Get started</Link>
          </Button>
          <LandingMobileMenu />
        </div>
      </nav>
    </header>
  );
}
