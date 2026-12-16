'use client';

import { cn } from "@/shared/lib/utils/tailwind-cn";
import { useEffect, useState } from "react";
import Step1 from "./step-1";
import Step2 from "./step-2";
import Step3 from "./step-3";
import { ChevronLeft } from "lucide-react";
import { FORGOT_PASSWORD_STEP_KEY } from "../_constants/storage.constant";

export default function ManageSteps() {
  const [step, setStep] = useState(1);
  const [isHydrated, setIsHydrated] = useState(false);

  // Restore the saved step after a refresh
  useEffect(() => {
    const savedStep = Number(localStorage.getItem(FORGOT_PASSWORD_STEP_KEY));
    if (savedStep >= 1 && savedStep <= 3) setStep(savedStep);
    setIsHydrated(true);
  }, []);

  // Save the step whenever it changes
  useEffect(() => {
    if (isHydrated) localStorage.setItem(FORGOT_PASSWORD_STEP_KEY, String(step));
  }, [step, isHydrated]);

  // Avoid flashing step 1 before the saved step is restored
  if (!isHydrated) return null;

  return(
    <section className=" my-10 w-full">
      {/* Steps: dots joined by lines that stretch with the screen width */}
      <div className="flex items-center w-full max-w-96 bg-blue-50 gap-3 px-4 py-1.5 rounded-lg ">
        {/* Step-1 */}
        <span className="sr-only">Step 1: Enter your email</span>
        <div className={cn('size-5 shrink-0 transition-colors duration-300', step === 1 ? 'bg-blue-600' : 'bg-gray-300')}></div>
        <div className={cn('h-1 flex-1 transition-colors duration-300', step > 1 ? 'bg-blue-200' : 'bg-gray-300')}></div>

        {/* Step-2 */}
        <span className="sr-only">Step 2: Verify your email</span>
        <div className={cn('size-5 shrink-0 transition-colors duration-300', step === 2 ? 'bg-blue-600' : 'bg-gray-300')}></div>
        <div className={cn('h-1 flex-1 transition-colors duration-300', step > 2 ? 'bg-blue-200' : 'bg-gray-300')}></div>

        {/* Step-3 */}
        <span className="sr-only">Step 3: Reset your password</span>
        <div className={cn('size-5 shrink-0 transition-colors duration-300', step === 3 ? 'bg-blue-600' : 'bg-gray-300')}></div>
      </div>

      <div className=" flex justify-start items-start gap-2">
        {
          step > 1 &&(
            <div onClick={() => {setStep(step - 1)}} className=" text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-blue-50 duration-300 flex shrink-0 justify-center items-center cursor-pointer mt-5 w-10 h-20">
              <ChevronLeft  className="size-8"/>
            </div>
          )
        }

        {/* Current step, takes the space left next to the back button */}
        <div className="flex-1 min-w-0">
          {
            step === 1 && (
              <Step1 onNext={() => setStep(2)} />
            )
          }

          {
            step === 2 && (
              <Step2 onNext={() => setStep(3)} onBack={()=> setStep(1)}/>
            )
          }

          {
            step === 3 && (
              <Step3 />
            )
          }
        </div>

      </div>



    </section>


  )
}