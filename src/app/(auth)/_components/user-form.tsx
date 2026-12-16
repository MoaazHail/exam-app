'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle, PencilLine } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/shared/ui/form';
import { Input } from '@/shared/ui/input';
import PasswordInput from '@/shared/ui/password-input';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { profileSchema, registerSchema } from '@/shared/lib/schemas/auth.schema';
import { RegisterFormValues } from '@/shared/lib/types/auth';
import ErrorMessage from './error-message';
import ChangeEmailModal from './modal';

export type UserFormValues = Omit<RegisterFormValues, 'password' | 'rePassword'> &
  Partial<Pick<RegisterFormValues, 'password' | 'rePassword'>>;

type UserFormProps = {
  /** 'register' shows password fields, 'profile' hides them. */
  mode?: 'register' | 'profile';
  /** Initial values (e.g. from the next-auth session). Form resets when they change. */
  defaultValues?: Partial<UserFormValues>;
  onSubmit: (values: UserFormValues) => void;
  isPending?: boolean;
  errorMessage?: string;
  submitLabel?: string;
  /** Change-email modal handlers (profile mode). Throw to show an error in the modal. */
  onSendEmailOtp?: (newEmail: string) => Promise<void>;
  onVerifyEmailOtp?: (newEmail: string, code: string) => Promise<void>;
};

const EMPTY_VALUES: RegisterFormValues = {
  username: '',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  rePassword: '',
  phone: '',
};

function UserForm({
  mode = 'register',
  defaultValues,
  onSubmit,
  isPending = false,
  errorMessage,
  submitLabel,
  onSendEmailOtp,
  onVerifyEmailOtp,
}: UserFormProps) {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const withPassword = mode === 'register';
  const label = submitLabel ?? (withPassword ? 'register' : 'save');

  const form = useForm<RegisterFormValues>({
    defaultValues: { ...EMPTY_VALUES, ...defaultValues },
    resolver: zodResolver(withPassword ? registerSchema : (profileSchema as unknown as typeof registerSchema)),
  });

  // Refill when the session data arrives/changes
  useEffect(() => {
    if (defaultValues) form.reset({ ...EMPTY_VALUES, ...defaultValues });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(defaultValues)]);

  function handleSubmit(values: RegisterFormValues) {
    form.clearErrors('root');
    if (withPassword) return onSubmit(values);
    const { password, rePassword, ...rest } = values;
    void password;
    void rePassword;
    onSubmit(rest);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className={cn(
          'flex flex-col justify-center items-start gap-4',
          'px-3 pb-4',
          'md:px-0 md:pb-0',
          'lg:w-full'
        )}
      >
        <div className="flex flex-col sm:flex-row justify-center items-start gap-4 sm:gap-3 w-full">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field, fieldState }) => (
              <FormItem className="w-full">
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input error={!!fieldState.error} placeholder="Moaaz" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lastName"
            render={({ field, fieldState }) => (
              <FormItem className="w-full">
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input error={!!fieldState.error} placeholder="Alshahed" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="username"
          render={({ field, fieldState }) => (
            <FormItem className="w-full">
              <FormLabel isRequired={mode === 'register'}>Username</FormLabel>
              <FormControl>
                <Input error={!!fieldState.error} disabled={mode === 'profile'} placeholder="Moaaz Hail Alshahed" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <FormItem className="w-full">
              {
                mode === 'profile' ? (
                  <div className="flex justify-between items-center">
                    <FormLabel>Email</FormLabel>
                    <button
                      type="button"
                      onClick={() => setIsEmailModalOpen(true)}
                      className="text-sm text-blue-500 cursor-pointer flex gap-2 underline"
                    >
                      <PencilLine className="size-4" />
                      <span className="text-sm text-blue-500">Change</span>
                    </button>
                  </div>
                ) : <FormLabel isRequired>Email</FormLabel>
              }
                
              <FormControl>
                <Input error={!!fieldState.error} disabled={mode === 'profile'} placeholder="user@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field, fieldState }) => (
            <FormItem className="w-full">
              <FormLabel isRequired={mode === 'register'}>Phone</FormLabel>
              <FormControl>
                <Input error={!!fieldState.error} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {withPassword ? (
          <>
            <FormField
              control={form.control}
              name="password"
              render={({ field, fieldState }) => (
                <FormItem className="w-full">
                  <FormLabel isRequired>Password</FormLabel>
                  <FormControl>
                    <PasswordInput error={!!fieldState.error} placeholder="*********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rePassword"
              render={({ field, fieldState }) => (
                <FormItem className="w-full">
                  <FormLabel isRequired>Re-Password</FormLabel>
                  <FormControl>
                    <PasswordInput error={!!fieldState.error} placeholder="*********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        ) : null}

        {errorMessage ? <ErrorMessage message={errorMessage} /> : null}

        <Button type="submit" className="w-full my-6" disabled={isPending}>
          {isPending ? (
            <span className="flex justify-center items-center gap-2">
              <LoaderCircle className="size-4 animate-spin" />
              {label}
            </span>
          ) : (
            label
          )}
        </Button>

      </form>

      {/* Outside <form>: React events bubble through portals and would submit the profile form */}
      {mode === 'profile' ? (
        <ChangeEmailModal
          open={isEmailModalOpen}
          onOpenChange={setIsEmailModalOpen}
          currentEmail={form.getValues('email')}
          onSendOtp={onSendEmailOtp}
          onVerifyOtp={onVerifyEmailOtp}
          onSuccess={(newEmail) => form.setValue('email', newEmail, { shouldDirty: true })}
        />
      ) : null}
    </Form>
  );
}

export default UserForm;
