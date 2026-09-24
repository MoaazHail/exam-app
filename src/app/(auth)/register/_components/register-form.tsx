'use client';

import { Button } from '@/shared/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import { useForm } from 'react-hook-form';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema } from '@/shared/lib/schemas/auth.schema';
import { useMutation } from '@tanstack/react-query';
import { LoaderCircle } from 'lucide-react';
import { RegisterFormValues, RegisterResponse } from '@/shared/lib/types/auth';
import { API_HEADER } from '@/shared/lib/constants';
import PasswordInput from '@/shared/ui/password-input';
import ErrorMessage from '../../_components/error-message';
import { PhoneInput } from '@/shared/ui/phone-input';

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

  // Mutation
  const registerMutation = useMutation({
    mutationFn: async ({email, password,rePassword, firstName, lastName, username, phone}: RegisterFormValues)=>{
      const response = await fetch(`https://exam.elevateegy.com/api/v1/auth/signup`,{ 
          method:'POST',
          body:JSON.stringify({ 
            email, 
            password,
            rePassword,
            firstName, 
            lastName, 
            username, 
            phone
          }),
          headers: {... API_HEADER}
        }) 
        const payload: ApiResponse<RegisterResponse> = await response.json();
        
        console.log(payload);

         // API Error
        if ("code" in payload) {
          throw new Error(payload.message);
        }
        return payload;
    },
    onSuccess: ()=>{
      console.log("in Success")
      window.location.href= '/login';
    },
  })

  // Functions
  async function onSubmit({email, password, rePassword, firstName, lastName, username, phone}: RegisterFormValues) {
    form.clearErrors('root');
    
    // Register
    registerMutation.mutate({email, password, rePassword, firstName, lastName, username, phone})
    
    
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
          'lg:w-96'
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
        <FormField
            control={form.control}
            name="phone"
            render={({ field, fieldState }) => (
              <FormItem className=" w-full">
                {/* Label */}
                <FormLabel isRequired>Phone</FormLabel>

                {/* Control */}
                <FormControl>
                  <PhoneInput error={!!fieldState.error} {...field} />
                  {/* <Input error={!!fieldState.error} {...field} /> */}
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
        {registerMutation.isError ? (<ErrorMessage message={registerMutation.error.message} />) : null}

        {/* Submit Button */}
        <Button type="submit" className=" w-full my-6">
          {registerMutation.isPending ? 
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