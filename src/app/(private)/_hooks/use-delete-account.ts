import { AUTH_URL } from "@/shared/lib/constants";
import { useMutation } from "@tanstack/react-query";
import { signOut } from "next-auth/react";
import { toast } from "@/shared/hooks/use-toast";
import { deleteAccount } from "../_api/delete-account";

export function useDeleteAccount() {
  return useMutation({
    mutationFn: async () => {
      const payload = await deleteAccount();

      // API error
      if ('code' in payload) {
        throw new Error(payload.message);
      }
      return payload;
    },
    // The account is gone on the backend -> clear the next-auth cookie and leave
    onSuccess: () => signOut({ callbackUrl: AUTH_URL.LOGIN }),
    onError: (error) => toast({ variant: 'destructive', title: 'Delete failed', description: error.message }),
  })
}
