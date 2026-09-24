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
    <section className=" my-10">
      {/* Steps */}
      <div className="flex justify-center items-center w-96 bg-blue-50 gap-20 py-1.5 rounded-lg ">
        {/* Step-1 */}
        <span className="sr-only">Step 1: Enter your email</span>
        <div className={cn( step === 1 ? "size-5 bg-blue-600 transition-colors duration-300" : "size-5 bg-gray-300 transition-colors duration-300")}></div>

        {/* Step-2 */}
        <span className="sr-only">Step 2: Verify your email</span>
        <div className={cn( 'relative',step === 2 ? "size-5 bg-blue-600 transition-colors duration-300" : "size-5 bg-gray-300 ", 
          "before:content-[''] before:h-1 before:w-20 before:absolute before:left-2 before:top-1/2 before:ml-3 before:-translate-y-1/2 before:bg-gray-300 ",
          "after:content-[''] after:h-1 after:w-20 after:absolute after:right-2 after:top-1/2 after:mr-3 after:-translate-y-1/2 after:bg-blue-200 ")}></div>

        {/* Step-3 */}
        <span className="sr-only">Step 3: Reset your password</span>
        <div className={cn( step === 3 ? "size-5 bg-blue-600" : "size-5 bg-gray-300 ")}></div>
      </div>

      <div className=" flex justify-center items-left gap-2">
        {
          step > 1 &&(
            <div onClick={() => {setStep(step - 1)}} className=" text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-blue-50 duration-300 flex justify-center items-center cursor-pointer mt-2 w-10 h-20">
              <ChevronLeft  className="size-8"/>
            </div>
          )
        }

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



    </section>


  )
}