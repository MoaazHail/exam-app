import { useMutation} from "@tanstack/react-query";
import { register } from "../_api/register";

export function useRegister() {
  return useMutation({
    mutationFn: register,
  });
}