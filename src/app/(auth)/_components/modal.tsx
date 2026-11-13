'use client';

import { useEffect, useState } from 'react';
import { LoaderCircle, Mail, ShieldCheck } from 'lucide-react';
import Modal from '@/shared/components/modal';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/shared/ui/input-otp';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import ErrorMessage from './error-message';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Step = 'email' | 'otp';

export type ChangeEmailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Current email, shown as a hint. */
  currentEmail?: string;
  /** Step 1: request an OTP for the new email. Throw to show an error. */
  onSendOtp?: (newEmail: string) => Promise<void>;
  /** Step 2: verify the OTP. Throw to show an error. */
  onVerifyOtp?: (newEmail: string, code: string) => Promise<void>;
  /** Called after a successful verification. */
  onSuccess?: (newEmail: string) => void;
};

export default function ChangeEmailModal({
  open,
  onOpenChange,
  currentEmail,
  onSendOtp,
  onVerifyOtp,
  onSuccess,
}: ChangeEmailModalProps) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Reset everything whenever the modal closes, so it reopens on step 1
  useEffect(() => {
    if (open) return;
    setStep('email');
    setEmail('');
    setCode('');
    setError(null);
    setIsPending(false);
    setSecondsLeft(0);
  }, [open]);

  // Resend countdown
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timeout = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timeout);
  }, [secondsLeft]);

  async function run(action: () => Promise<void>) {
    setError(null);
    setIsPending(true);
    try {
      await action();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
      return false;
    } finally {
      setIsPending(false);
    }
  }

  async function sendOtp() {
    if (!EMAIL_REGEX.test(email)) return setError('Invalid email address');
    if (email.toLowerCase() === currentEmail?.toLowerCase()) return setError('This is already your email');

    const ok = await run(async () => onSendOtp?.(email));
    if (ok) {
      setCode('');
      setSecondsLeft(RESEND_SECONDS);
      setStep('otp');
    }
  }

  async function verify(value: string) {
    if (value.length !== OTP_LENGTH || isPending) return;

    const ok = await run(async () => onVerifyOtp?.(email, value));
    if (ok) {
      onSuccess?.(email);
      onOpenChange(false);
    }
  }

  function handleCodeChange(value: string) {
    setCode(value);
    setError(null);
    if (value.length === OTP_LENGTH) void verify(value);
  }

  async function resend() {
    const ok = await run(async () => onSendOtp?.(email));
    if (ok) {
      setCode('');
      setSecondsLeft(RESEND_SECONDS);
    }
  }

  const isEmailStep = step === 'email';

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEmailStep ? 'Change email' : 'Verify OTP'}
      description={
        isEmailStep
          ? 'Enter your new email address and we will send you a verification code.'
          : `Enter the ${OTP_LENGTH}-digit code we sent to ${email}`
      }
      className="max-w-md rounded-none"
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2" aria-label={`Step ${isEmailStep ? 1 : 2} of 2`}>
        <span className={cn('h-1 flex-1 bg-blue-600')} />
        <span className={cn('h-1 flex-1', isEmailStep ? 'bg-gray-200' : 'bg-blue-600')} />
      </div>

      {isEmailStep ? (
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            void sendOtp();
          }}
        >
          <div className="flex justify-center">
            <span className="flex size-14 items-center justify-center bg-blue-50 text-blue-600">
              <Mail className="size-7" />
            </span>
          </div>

          {currentEmail ? (
            <p className="text-sm text-gray-500">
              Current email: <span className="font-semibold text-foreground">{currentEmail}</span>
            </p>
          ) : null}

          <div className="flex flex-col gap-2">
            <label htmlFor="new-email" className="text-sm font-medium">
              New email
            </label>
            <Input
              id="new-email"
              type="email"
              autoFocus
              placeholder="user@example.com"
              value={email}
              error={!!error}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
            />
          </div>

          {error ? <ErrorMessage message={error} /> : null}

          <Button type="submit" className="w-full" disabled={!email || isPending}>
            {isPending ? (
              <span className="flex items-center justify-center gap-2">
                <LoaderCircle className="size-4 animate-spin" />
                Send OTP
              </span>
            ) : (
              'Send OTP'
            )}
          </Button>
        </form>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <span className="flex size-14 items-center justify-center bg-blue-50 text-blue-600">
            <ShieldCheck className="size-7" />
          </span>

          <InputOTP maxLength={OTP_LENGTH} value={code} onChange={handleCodeChange} disabled={isPending} autoFocus>
            <InputOTPGroup>
              {Array.from({ length: OTP_LENGTH }, (_, i) => (
                <InputOTPSlot key={i} index={i} />
              ))}
            </InputOTPGroup>
          </InputOTP>

          <div className="text-sm">
            {secondsLeft > 0 ? (
              <span className="text-gray-500">
                You can request another code in{' '}
                <span className="font-bold text-blue-600">0:{String(secondsLeft).padStart(2, '0')}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={resend}
                disabled={isPending}
                className="font-bold text-blue-600 underline disabled:opacity-50"
              >
                Resend OTP
              </button>
            )}
          </div>

          {error ? (
            <div className="w-full">
              <ErrorMessage message={error} />
            </div>
          ) : null}

          <div className="flex w-full gap-3">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              disabled={isPending}
              onClick={() => {
                setError(null);
                setStep('email');
              }}
            >
              Back
            </Button>
            <Button
              type="button"
              className="w-full"
              disabled={code.length !== OTP_LENGTH || isPending}
              onClick={() => verify(code)}
            >
              {isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <LoaderCircle className="size-4 animate-spin" />
                  Verify
                </span>
              ) : (
                'Verify'
              )}
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
