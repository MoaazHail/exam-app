import { useMutation } from "@tanstack/react-query";
import { forgotPassword, resetPassword, verifyResetCode } from "../_api/forgot-password";
import { OTP_EXPIRES_AT_KEY, RESEND_OTP_SECONDS } from "../_constants/storage.constant";

export function useForgotPassword() {
  return useMutation({
    mutationFn: async (email: string) => {
      const payload = await forgotPassword(email);
      if ('code' in payload) throw new Error(payload.message);
      return payload;
    },
    onSuccess: () => {
      // Start the resend timer (saved as a timestamp so it survives a refresh)
      localStorage.setItem(OTP_EXPIRES_AT_KEY, String(Date.now() + RESEND_OTP_SECONDS * 1000));
    },
  });
}

export function useVerifyResetCode() {
  return useMutation({
    mutationFn: async (resetCode: string) => {
      const payload = await verifyResetCode(resetCode);
      if ('code' in payload) throw new Error(payload.message);
      return payload;
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async ({ email, newPassword }: { email: string; newPassword: string }) => {
      const payload = await resetPassword({ email, newPassword });
      if ('code' in payload) throw new Error(payload.message);
      return payload;
    },
  });
}
