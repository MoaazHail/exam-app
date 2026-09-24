'use client'

import { Button } from '@/shared/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/form';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import Footer from '../../_components/footer';
import { useEffect } from 'react';
import { Input } from '@/shared/ui/input';
import {step1Schema, Step1Schema} from '@/shared/lib/schemas/auth.schema';
import ErrorMessage from '../../_components/error-message';
import { useForgotPassword } from '../_hooks/useForgotPassword';

type Step1Props = {
  onNext: () => void;
};

export default function Step1({ onNext }: Step1Props) {
  // Form
  const form = useForm<{email: string}>({
    defaultValues: {
      email: '',
    },
    resolver: zodResolver(step1Schema),
    mode: 'onChange',
  })

  // Variables
  const email = form.watch('email');

  // Effect
  useEffect(()=>{
    // Fill the field with the email saved from the login page (plain string, no quotes)
    const savedEmail = localStorage.getItem('email');

    if (savedEmail) {
      form.setValue('email', savedEmail, { shouldValidate: true, shouldDirty: true });
    }
  },[form])

  useEffect(()=>{
    // Keep localStorage in sync while the user edits the email
    if (step1Schema.shape.email.safeParse(email).success) {
      localStorage.setItem('email', email);
    }
  },[email])

  // Mutation
  const { mutate: sendOtp, isPending, error } = useForgotPassword();

  // Functions
  function onSubmit( {email}: Step1Schema ) {
    // Save Email In Localstorage
    localStorage.setItem('email', email);

    // Send OTP, then go to Step 2
    sendOtp(email, { onSuccess: () => onNext() });
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn(
          'flex flex-col justify-center items-start gap-4 mt-5',

          // Small Screen
          'px-3 pb-4',

          // Middle Screen
          'md:px-0 md:pb-0',

          // Large Screen
          'lg:w-96'
        )}
      >
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel isRequired >Email</FormLabel>

              {/* Control */}
              <FormControl>
                <Input error={!!fieldState.error} placeholder="user@example.com" {...field} />
              </FormControl>

              {/* Message */}
              <FormMessage />
            </FormItem>
          )}
        />



        {/* Error */}
        {error && <ErrorMessage message={error.message} />}

        {/* Submit Button */}
        <Button type="submit" variant={'outline'} disabled={!form.formState.isValid || isPending} className=" w-full my-10">
          {isPending ?
          <span className=" flex justify-center items-center gap-2">
            <LoaderCircle className=" size-4 animate-spin" />
            next
          </span> : 'next'}
        </Button>

        {/* Form Footer */}
        <Footer paragraph="Already have an account? " actionLabel="Login" href="/login" className="w-full mt-3 flex justify-center" />
      </form>
    </Form>
  )
}
