'use client';

import { Button } from '@/shared/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { useForm } from 'react-hook-form';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/shared/lib/schemas/auth.schema';
import { LoaderCircle } from 'lucide-react';
import { RegisterFormValues } from '@/shared/lib/types/auth';
import PasswordInput from '@/shared/ui/password-input';
import ErrorMessage from '../../_components/error-message';
import { useRegister } from '../_hooks/useRegister';

function RegisterForm() {
  // Form
  const form = useForm<RegisterFormValues>({
    defaultValues: {
      username:"",
      firstName:"",
      lastName:"",
      email: "",
      password:"",
      rePassword:"",
      phone:"",
    },
    resolver: zodResolver(registerSchema),
  });

  const {mutate, isPending, isError, error } = useRegister(form.getValues())

  // Functions
  function onSubmit() {
    mutate();
  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn(
          'flex flex-col justify-center items-start gap-4',

          // Small Screen
          'px-3 pb-4',

          // Middle Screen
          'md:px-0 md:pb-0',

          // Large Screen
          'lg:w-full'
        )}
      >

        <div className="flex justify-center items-center gap-3 w-full ">
          {/* First Name Field */}
          <FormField
            control={form.control}
            name="firstName"
            render={({ field, fieldState }) => (
              <FormItem className=" w-full">
                {/* Label */}
                <FormLabel>First Name</FormLabel>

                {/* Control */}
                <FormControl>
                  <Input error={!!fieldState.error} placeholder="Moaaz" {...field} />
                </FormControl>

                {/* Message */}
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Last Name Field */}
          <FormField
            control={form.control}
            name="lastName"
            render={({ field, fieldState }) => (
              <FormItem className=" w-full">
                {/* Label */}
                <FormLabel>Last Name</FormLabel>

                {/* Control */}
                <FormControl>
                  <Input error={!!fieldState.error} placeholder="Alshahed" {...field} />
                </FormControl>

                {/* Message */}
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        {/* Username Field */}
        <FormField
            control={form.control}
            name="username"
            render={({ field, fieldState }) => (
              <FormItem  className=" w-full">
                {/* Label */}
                <FormLabel isRequired>Username</FormLabel>

                {/* Control */}
                <FormControl>
                  <Input error={!!fieldState.error} placeholder="Moaaz Hail Alshahed" {...field} />
                </FormControl>

                {/* Message */}
                <FormMessage />
              </FormItem>
            )}
          />

        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel isRequired>Email</FormLabel>

              {/* Control */}
              <FormControl>
                <Input error={!!fieldState.error} placeholder="user@example.com" {...field} />
              </FormControl>

              {/* Message */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Phone Field */}
        <FormField
            control={form.control}
            name="phone"
            render={({ field, fieldState }) => (
              <FormItem className=" w-full">
                {/* Label */}
                <FormLabel isRequired>Phone</FormLabel>

                {/* Control */}
                <FormControl>
                  {/* <PhoneInput error={!!fieldState.error} {...field} /> */}
                  <Input error={!!fieldState.error} {...field} />
                </FormControl>

                {/* Message */}
                <FormMessage />
              </FormItem>
            )}
          />

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel isRequired>Password</FormLabel>

              {/* Control */}
              <FormControl>
                <PasswordInput error={!!fieldState.error} placeholder="*********" {...field} />
                {/* <Input  type="password" /> */}
              </FormControl>

              {/* Message */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Re-Password Field */}
        <FormField
          control={form.control}
          name="rePassword"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel isRequired>Re-Password</FormLabel>

              {/* Control */}
              <FormControl>
                <PasswordInput error={!!fieldState.error} placeholder="*********" {...field} />
                {/* <Input  type="password" /> */}
              </FormControl>

              {/* Message */}
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Error Message */}
        {isError ? (<ErrorMessage message={error.message} />) : null}

        {/* Submit Button */}
        <Button type="submit" className=" w-full my-6">
          {isPending ? 
          <span className=" flex justify-center items-center gap-2">
            <LoaderCircle className=" size-4 animate-spin" />
            register
          </span> : 'register'}
        </Button>
      </form>
    </Form>
  )
}

export default RegisterForm