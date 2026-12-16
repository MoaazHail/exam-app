'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Loader2, UserRoundX } from 'lucide-react';
import ConfirmModal from '@/shared/components/confirm-modal';
import { useDeleteAccount } from '../../_hooks/use-delete-account';

export default function ActionButton() {
  // State
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Mutation
  const { mutate, isPending } = useDeleteAccount();

  function deleteAccount() {
    // Close only on failure, on success the user is signed out and leaves the page
    mutate(undefined, { onError: () => setConfirmOpen(false) });
  }

  return (
    <li className="shrink-0 md:mt-auto">
      <Button
        variant="destructive_outline"
        className="w-full h-full md:h-auto flex justify-start items-center gap-2.5 whitespace-nowrap"
        disabled={isPending}
        onClick={() => setConfirmOpen(true)}
      >
        {isPending ? <Loader2 className="size-5 shrink-0 animate-spin" /> : <UserRoundX className="size-5 shrink-0" />}

        <span>delete account</span>
      </Button>

      {/* Ask before deleting, it can't be undone */}
      <ConfirmModal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        variant="error"
        title="Delete your account?"
        description="This permanently deletes your account and you will be logged out. This can't be undone."
        confirmLabel="Yes, delete my account"
        onConfirm={deleteAccount}
        isPending={isPending}
      />
    </li>
  );
}
