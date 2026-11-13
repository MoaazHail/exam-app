'use client';

import { useSession } from 'next-auth/react';
import UserForm, { UserFormValues } from '@/app/(auth)/_components/user-form';
import { useUpdateProfile } from '../_hook/use-update-profile';

function ProfileForm() {
  const { data: session, update } = useSession();
  const user = session?.user;

  const { mutate, isPending, error } = useUpdateProfile();

  function onSubmit({ username, firstName, lastName, email, phone }: UserFormValues) {
    const values = { username, firstName, lastName, email, phone };

    mutate(values, {
      // Backend saved it -> refresh the JWT/session cookie too
      onSuccess: () => update(values),
    });
  }

  return (
    <UserForm
      mode="profile"
      defaultValues={{
        username: user?.username ?? '',
        firstName: user?.firstName ?? '',
        lastName: user?.lastName ?? '',
        email: user?.email ?? '',
        phone: user?.phone ?? '',
      }}
      onSubmit={onSubmit}
      isPending={isPending}
      errorMessage={error?.message}
    />
  );
}

export default ProfileForm;
