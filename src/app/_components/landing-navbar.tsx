import Link from 'next/link';
import { FolderCode } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { AUTH_URL, PRIVATE_URL, PUBLIC_URL } from '@/shared/lib/constants/pages.constants';
import { LANDING_NAV_LINKS } from '../_constants/landing.constant';
import LandingMobileMenu from '../_components/landing-mobile-menu';
import {getToken} from "@/shared/lib/utils/manage-token";

export default async function LandingNavbar() {
  const isAuthorize = await getToken();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <nav className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href={PUBLIC_URL.LANDING} className="flex items-center gap-2.5 text-blue-600">
          <FolderCode className="size-8" />
          <span className="font-semibold text-sm md:text-xl capitalize">Exam App</span>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
          {LANDING_NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-blue-600 transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        {!isAuthorize ?
         (<div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href={AUTH_URL.LOGIN}>Log in</Link>
          </Button>
          <Button asChild size="sm">
            <Link href={AUTH_URL.REGISTER}>Get started</Link>
          </Button>
          <LandingMobileMenu />
        </div>): (<div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link href={PRIVATE_URL.DIPLOMAS}>Go to dashboard</Link>
          </Button>
          <LandingMobileMenu />
        </div>)}
      </nav>
    </header>
  );
}
