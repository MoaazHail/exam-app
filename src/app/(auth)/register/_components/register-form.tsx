'use client';

import UserForm, { UserFormValues } from '../../_components/user-form';
import { RegisterFormValues } from '@/shared/lib/types/auth';
import { useRegister } from '../_hooks/useRegister';

function RegisterForm() {
  const { mutate, isPending, error } = useRegister();

  // In register mode the schema guarantees password and rePassword are filled
  function onSubmit(values: UserFormValues) {
    mutate(values as RegisterFormValues);
  }

  return (
    <UserForm
      mode="register"
      onSubmit={onSubmit}
      isPending={isPending}
      errorMessage={error?.message}
    />
  );
}

export default RegisterForm;
