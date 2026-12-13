'use server';

import { API_HEADER } from "@/shared/lib/constants";
import { ForgotPasswordResponse, VerifyResetCodeResponse } from "@/shared/lib/types/auth";

// Send OTP to the user's email
export async function forgotPassword(email: string) {
  const response = await fetch(`${process.env.API_URL}/auth/forgotPassword`, {
    method: 'POST',
    body: JSON.stringify({ email }),
    headers: { ...API_HEADER }
  })
  const payload: ApiResponse<ForgotPasswordResponse> = await response.json();
  return payload;
}

// Verify the OTP entered by the user
export async function verifyResetCode(resetCode: string) {
  const response = await fetch(`${process.env.API_URL}/auth/verifyResetCode`, {
    method: 'POST',
    body: JSON.stringify({ resetCode }),
    headers: { ...API_HEADER }
  })
  const payload: ApiResponse<VerifyResetCodeResponse> = await response.json();
  return payload;
}

export async function resetPassword({ email, newPassword }: { email: string; newPassword: string }) {
  const response = await fetch(`${process.env.API_URL}/auth/resetPassword`, {
    method: 'PUT',
    body: JSON.stringify({ email, newPassword }),
    headers: { ...API_HEADER }
  })
  const payload: ApiResponse<unknown> = await response.json();
  return payload;
}
