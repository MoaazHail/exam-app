import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { register } from "../_api/register";
import { RegisterFormValues } from "@/shared/lib/types/auth";
import { toast } from "@/shared/hooks/use-toast";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: RegisterFormValues) => {
      const payload = await register(data);

      // API Error
      if ('code' in payload) throw new Error(payload.message);

      return payload;
    },
    onSuccess: () => {
      toast({ variant: 'default', title: 'Register successful', description: 'You have successfully registered' });
      router.push('/login');
    },
  });
}
