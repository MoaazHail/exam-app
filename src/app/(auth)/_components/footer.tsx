import { cn } from '@/shared/lib/utils/tailwind-cn';
import Link from 'next/link';
import React from 'react';

type FooterProps = {
  paragraph: string;
  actionLabel: string;
  href: string;
  className?: string;
};
export default function Footer({ paragraph, actionLabel, href, className }: FooterProps) {
  return (
    <p className={cn(' flex justify-start items-center gap-2 text-sm', className)}>
      {paragraph}
      <Link href={href} className="first-letter:uppercase text-blue-600 cursor-pointer">
        {actionLabel}
      </Link>
    </p>
  );
}
