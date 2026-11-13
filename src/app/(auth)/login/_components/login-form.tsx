'use client';

import { Button } from '@/shared/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/shared/lib/schemas/auth.schema';
import { signIn } from 'next-auth/react';
import { LoaderCircle } from 'lucide-react';
import { LoginFormValues } from '@/shared/lib/types/auth';
import { useEffect, useState } from 'react';
import PasswordInput from '@/shared/ui/password-input';
import ErrorMessage from '../../_components/error-message';
import { PRIVATE_URL, AUTH_URL } from '@/shared/lib/constants/index';
import { toast } from '@/shared/hooks/use-toast';

export default function LoginForm() {
  // Form
  const form = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(loginSchema),
  });

  // Variables
  const email = form.watch("email");
  
  // State
  const [error, setError] = useState<string | null>(null);
  const [loading,  setLoading] = useState<boolean>(false);
  
  
  // UseEffect
  useEffect(() => {
    const result = loginSchema.shape.email.safeParse(email);
    if (result.success) {
      // setLocalStorage("email", email);
      localStorage.setItem('email',email);
    }
  }, [email]);

  // Functions
  async function onSubmit({email, password}: LoginFormValues) {
    // Update Loading Flag
    setLoading(true);

    form.clearErrors('root');

    // Login
    const response = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    // Update Loading Flag
    setLoading(false);

    // Toast Message
    toast({
      variant: 'default',
      title: 'Login successful',
      description:'You have successfully logged in'
    })

    if(!response?.ok) {
      // Update Loading Flag
      setLoading(false);
      
      setError(response!.error)
      return;
    }

    const redirectUrl = new URLSearchParams(location.search).get("callbackUrl") || PRIVATE_URL.DIPLOMAS;    
    window.location.href = redirectUrl;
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
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <FormItem className=" w-full">
              {/* Label */}
              <FormLabel>Email</FormLabel>

              {/* Control */}
              <FormControl>
                <Input error={!!fieldState.error} placeholder="user@example.com" {...field} />
              </FormControl>

              {/* Message */}
              {
                ( fieldState.isDirty || fieldState.error ) &&  <FormMessage />
              }
              
            </FormItem>
          )}
        />

        <div className=" w-full">
          {/* Password Field */}
          <FormField
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <FormItem className=" w-full">
                {/* Label */}
                <FormLabel>Password</FormLabel>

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
          <Link href={AUTH_URL.FORGOT_PASSWORD} className=" capitalize text-blue-600 text-sm font-medium float-end pt-1.5">
            Forgot your password?
          </Link>
        </div>

        {/* Error Message */}
        {error ? ( <ErrorMessage message={error}/>) : null}

        {/* Submit Button */}
        <Button type="submit" disabled={form.formState.isDirty && !form.formState.isValid} className=" w-full my-6">
          {loading ? 
          <span className=" flex justify-center items-center gap-2">
            <LoaderCircle className=" size-4 animate-spin" />
            login
          </span> : 'login'}
        </Button>
      </form>

      <Button variant="outline"className=" w-full mb-6" onClick={()=>signIn('google')}>
          <span> Sign in with Google</span>
      </Button>
    </Form>
  );
}
