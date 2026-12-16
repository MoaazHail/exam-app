'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { EllipsisVertical, LayoutDashboard, LogOut, Presentation, UserRound } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import ConfirmModal from '@/shared/components/confirm-modal';
import { PRIVATE_URL, AUTH_URL, PUBLIC_URL } from '@/shared/lib/constants';
import { clearExamLock, readExamLock, submitRunningExam } from '@/shared/lib/utils/exam-lock';

export default function UserMenu() {
  // State
  const [open, setOpen] = useState(false);
  const [showExamWarning, setShowExamWarning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function logout() {
    return signOut({ callbackUrl: AUTH_URL.LOGIN });
  }

  // An exam is running: warn first instead of logging out straight away
  function handleLogoutClick() {
    if (readExamLock()) {
      setShowExamWarning(true);
      return;
    }

    void logout();
  }

  // "Yes, I know": hand the exam in (unanswered questions count as wrong), then log out
  async function submitExamAndLogout() {
    setIsSubmitting(true);

    try {
      await submitRunningExam();
    } finally {
      clearExamLock();
      await logout();
    }
  }

  return (
    <>
    {/* Logout during an exam */}
    <ConfirmModal
      open={showExamWarning}
      onOpenChange={setShowExamWarning}
      variant="warning"
      title="You have an exam in progress"
      description="If you log out now, your exam will be submitted with the answers you picked. Every question you haven't answered will be counted as a wrong answer."
      cancelLabel="Back to the exam"
      confirmLabel="Yes, I know"
      onConfirm={submitExamAndLogout}
      isPending={isSubmitting}
    />

    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Open user menu"
          className="shrink-0 p-1 text-gray-500 hover:text-blue-600 transition-colors"
        >
          <EllipsisVertical className="size-5" />
        </button>
      </PopoverTrigger>

      <PopoverContent side="top" align="start" className="w-48 p-0 rounded-none bg-white text-sm">
        <ul onClick={() => setOpen(false)}>
          <li>
            <Link
              href={PRIVATE_URL.ACCOUNT_SETTINGS}
              className="flex items-center gap-2.5 px-4 py-3 text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <UserRound className="size-4 text-gray-400" />
              Account
            </Link>
          </li>

          <li>
            <Link
              href={PRIVATE_URL.DASHBOARD}
              className="flex items-center gap-2.5 px-4 py-3 text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <LayoutDashboard className="size-4 text-gray-400" />
              Dashboard
            </Link>
          </li>

          <li>
            <Link
              href={PUBLIC_URL.LANDING}
              className="flex items-center gap-2.5 px-4 py-3 text-blue-800 hover:bg-blue-100 transition-colors"
            >
              <Presentation className="size-4 text-blue-400" />
              Landing page
            </Link>
          </li>

          <li className="border-t border-gray-200">
            <button
              type="button"
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-2.5 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="size-4" />
              Logout
            </button>
          </li>
        </ul>
      </PopoverContent>
    </Popover>
    </>
  );
}
