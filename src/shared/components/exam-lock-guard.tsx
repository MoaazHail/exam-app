'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { toast } from '@/shared/hooks/use-toast';
import { examLockUrl, isOnLockedExam, readExamLock } from '@/shared/lib/utils/exam-lock';

function warn() {
  toast({
    variant: 'destructive',
    title: 'Exam in progress',
    description: 'Finish the exam or wait for the time to end before leaving this page.',
  });
}

/**
 * Client side half of the exam lock (the middleware handles full page loads and new tabs).
 * Blocks in-app link clicks, and sends the user back if they reach another page anyway
 * (e.g. Back/Forward, which Next.js can serve from its cache without hitting the middleware).
 */
export default function ExamLockGuard() {
  const router = useRouter();
  const pathname = usePathname();
  const { status } = useSession();
  const isSignedIn = status === 'authenticated';

  // Landed on another page while an exam is running, go back to it
  useEffect(() => {
    if (!isSignedIn) return;

    const lock = readExamLock();
    if (!lock || isOnLockedExam(lock, pathname, window.location.search)) return;

    warn();
    router.replace(examLockUrl(lock));
  }, [isSignedIn, pathname, router]);

  // Stop link clicks before Next.js starts the navigation
  useEffect(() => {
    if (!isSignedIn) return;

    const onClick = (event: MouseEvent) => {
      const lock = readExamLock();
      if (!lock) return;

      const anchor = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin === window.location.origin && isOnLockedExam(lock, url.pathname, url.search)) return;

      event.preventDefault();
      event.stopPropagation();
      warn();
    };

    // Capture phase on document runs before React's own handlers
    document.addEventListener('click', onClick, true);

    return () => document.removeEventListener('click', onClick, true);
  }, [isSignedIn]);

  return null;
}
