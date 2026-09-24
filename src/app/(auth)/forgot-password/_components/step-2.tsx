'use client'

import Title from '../../_components/title'
import { ChevronLeft, MoveLeft } from 'lucide-react';
import { Button } from '@/shared/ui/button';

type Step2Props = {
  onNext: () => void;
};

export default function Step2({ onNext }: Step2Props) {

  return (
    <section>
      <div className="flex justify-start items-start gap-3">
        {/* Second Title */}
        <Title label="Send OTP" isSecondTitle={true} description="Enter the OTP sent to your email" />

      </div>
      

      {/* OTP Field */}
      

      {/*  */}
    </section>
  )
}
