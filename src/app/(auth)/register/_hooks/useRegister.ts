import { useMutation} from "@tanstack/react-query";
import { register } from "../_api/register";
import { RegisterFormValues } from "@/shared/lib/types/auth";
import { toast } from "@/shared/hooks/use-toast";

export function useRegister(data:RegisterFormValues) {
  return useMutation({
    mutationFn: async ()=>{
      register(data)
    },
    onSuccess: ()=>{
      window.location.href= '/login';
      toast({variant:'default', title:'Register successful', description:'You have successfully registered'})
    },
  });
}