'use client'

import React from 'react'
import Title from '../../_components/title'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/form'
import { Button } from '@/shared/ui/button'
import { LoaderCircle } from 'lucide-react'
import { cn } from '@/shared/lib/utils/tailwind-cn'
import { useForm } from 'react-hook-form'
import PasswordInput from '@/shared/ui/password-input'
import { zodResolver } from '@hookform/resolvers/zod'
import { step3Schema, Step3Schema } from '@/shared/lib/schemas/auth.schema'
import ErrorMessage from '../../_components/error-message'
import { useResetPassword } from '../_hooks/useForgotPassword'
import { FORGOT_PASSWORD_STEP_KEY, OTP_EXPIRES_AT_KEY } from '../_constants/storage.constant'

export default function Step3() {
  // Form
  const form = useForm<Step3Schema>({
    defaultValues: {
      newPassword: '',
      confirmPassword: ''
    },
    resolver: zodResolver(step3Schema),
    mode: 'onChange',
  })

  // Mutation
  const { mutate: resetPassword, isPending, error } = useResetPassword()

  // Submit
  function onSubmit({ newPassword }: Step3Schema) {
    // Email saved in Step 1
    const email = localStorage.getItem('email') ?? ''

    resetPassword({ email, newPassword }, {
      onSuccess: () => {
        // Clear the saved forgot-password flow, then go to login
        localStorage.removeItem(FORGOT_PASSWORD_STEP_KEY)
        localStorage.removeItem(OTP_EXPIRES_AT_KEY)
        window.location.href = '/login'
      },
    })
  }
  return (
    <section>
      {/* Second Title */}
      <Title label="Reset Password" isSecondTitle={true} description="Enter your new password below" />
      

      {/* OTP Field */}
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
        {/* New Password Field */}
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel isRequired >New password</FormLabel>

              {/* Control */}
              <FormControl>
                <PasswordInput error={!!fieldState.error} placeholder="Enter your new password" {...field} />
              </FormControl>

              {/* Message */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Confirm Password Field */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel isRequired >Confirm password</FormLabel>

              {/* Control */}
              <FormControl>
                <PasswordInput error={!!fieldState.error} placeholder="Confirm your new password" {...field} />
              </FormControl>

              {/* Message */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Error */}
        {error && <ErrorMessage message={error.message} />}

        {/* Submit Button */}
        <Button type="submit" variant={'outline'} disabled={!form.formState.isValid || isPending} className=" w-full my-3">
          {isPending ?
          <span className=" flex justify-center items-center gap-2">
            <LoaderCircle className=" size-4 animate-spin" />
            next
          </span> : 'next'}
        </Button>
      </form>
    </Form>
    </section>
  )
}
