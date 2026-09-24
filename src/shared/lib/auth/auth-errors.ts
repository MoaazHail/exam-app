const AUTH_ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: 'Invalid email or password. Please try again.',
  Configuration: 'Login is not configured correctly. Please contact support.',
};

export function getLoginErrorMessage(code?: string | null) {
  if (!code) {
    return 'Something went wrong. Please try again.';
  }

  return AUTH_ERROR_MESSAGES[code] ?? AUTH_ERROR_MESSAGES.CredentialsSignin;
}
