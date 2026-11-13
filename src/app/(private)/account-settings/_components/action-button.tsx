'use client';

import { Button } from '@/shared/ui/button';
import { Loader2, UserRoundX } from 'lucide-react';
import { useDeleteAccount } from '../../_hooks/use-delete-account';

export default function ActionButton() {

  const { mutate, isPending } = useDeleteAccount();
  return (
    <li className="mt-auto">
      <Button variant="destructive_outline" className="w-full flex justify-start items-center gap-2.5" disabled={isPending} onClick={() => mutate()}>
        {isPending ? <Loader2 className="size-5 shrink-0 animate-spin" /> : <UserRoundX className="size-5 shrink-0" />}
        
        <span>delete account</span>
      </Button> 
    </li>
  )
}
