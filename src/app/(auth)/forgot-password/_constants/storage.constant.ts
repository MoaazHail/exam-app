// LocalStorage keys used to keep the forgot-password flow alive across refreshes
const FORGOT_PASSWORD_STEP_KEY = 'forgotPasswordStep';
const OTP_EXPIRES_AT_KEY = 'otpExpiresAt';

// Seconds before the user can request another OTP
const RESEND_OTP_SECONDS = 60;

export {
  FORGOT_PASSWORD_STEP_KEY,
  OTP_EXPIRES_AT_KEY,
  RESEND_OTP_SECONDS
}
