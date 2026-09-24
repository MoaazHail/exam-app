'use client'

import { useEffect, useState } from 'react';
import Title from '../../_components/title'
import ErrorMessage from '../../_components/error-message';
import { InputOTP, InputOTPSlot, InputOTPGroup } from '@/shared/ui/input-otp';
import { Button } from '@/shared/ui/button';
import { LoaderCircle } from 'lucide-react';
import { useForgotPassword, useVerifyResetCode } from '../_hooks/useForgotPassword';
import { OTP_EXPIRES_AT_KEY } from '../_constants/storage.constant';

type Step2Props = {
  onNext: () => void;
  onBack: () => void;
};

const OTP_LENGTH = 6;

// Seconds left until the saved expiry timestamp
function getSecondsLeft() {
  const expiresAt = Number(localStorage.getItem(OTP_EXPIRES_AT_KEY));
  if (!expiresAt) return 0;

  return Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
}

export default function Step2({ onNext, onBack }: Step2Props) {
  const [value, setValue] = useState('');
  const [email, setEmail] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  // Mutations
  const { mutate: resendOtp, isPending: isResending, error: resendError } = useForgotPassword();
  const { mutate: verifyOtp, isPending: isVerifying, error: verifyError, reset: resetVerify } = useVerifyResetCode();

  // Effect
  useEffect(()=>{
    setEmail(localStorage.getItem('email'));
    setSecondsLeft(getSecondsLeft());
  },[])

  useEffect(()=>{
    // Tick every second while the timer is running
    if (secondsLeft <= 0) return;

    const timeout = setTimeout(() => setSecondsLeft(getSecondsLeft()), 1000);
    return () => clearTimeout(timeout);
  },[secondsLeft])

  // Functions
  function verify(code: string) {
    if (code.length !== OTP_LENGTH) return;
    verifyOtp(code, { onSuccess: () => onNext() });
  }

  function handleChange(code: string) {
    setValue(code);
    resetVerify();

    // Verify automatically once the user fills all the slots
    if (code.length === OTP_LENGTH) verify(code);
  }

  function handleResend() {
    if (!email) return;

    resendOtp(email, {
      onSuccess: () => {
        setValue('');
        resetVerify();
        setSecondsLeft(getSecondsLeft());
      },
    });
  }

  const error = verifyError ?? resendError;

  return (
    <section className=' mt-5'>
      <div className="flex-col justify-start items-start gap-3">
        {/* Second Title */}
        <Title label="Send OTP" isSecondTitle={true} description="Enter the OTP sent to your email" >
          <div className='flex justify-center items-center'>
            <span className='mr-5'>{email}</span>
            <span className='uppercase underline text-blue-600 cursor-pointer font-bold' onClick={()=> onBack()}>edit!</span>
          </div>
        </Title>

      </div>


      {/* OTP Field */}
      <InputOTP
        maxLength={OTP_LENGTH}
        value={value}
        onChange={handleChange}
        disabled={isVerifying}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      {/* Timer / Resend */}
      <div className="text-center text-sm mt-4">
        {secondsLeft > 0 ? (
          <span className='text-gray-500'>
            You can request another code in <span className='font-bold text-blue-600'>0:{String(secondsLeft).padStart(2, '0')}</span>
          </span>
        ) : (
          <button
            type='button'
            onClick={handleResend}
            disabled={isResending}
            className='underline text-blue-600 font-bold disabled:opacity-50'
          >
            {isResending ? 'Sending...' : 'Send OTP'}
          </button>
        )}
      </div>

      {/* Error */}
      {error && <div className='mt-4'><ErrorMessage message={error.message} /></div>}

      <Button
        variant={'outline'}
        className='w-full mt-10'
        disabled={value.length !== OTP_LENGTH || isVerifying}
        onClick={() => verify(value)}
      >
        {isVerifying ?
        <span className=" flex justify-center items-center gap-2">
          <LoaderCircle className=" size-4 animate-spin" />
          Verify
        </span> : 'Verify'}
      </Button>
    </section>
  )
}
