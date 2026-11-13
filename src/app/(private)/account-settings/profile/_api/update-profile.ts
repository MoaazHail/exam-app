'use server';

import { API_HEADER } from '@/shared/lib/constants';
import { getToken } from '@/shared/lib/utils/manage-token';
import { UserFormValues } from '@/app/(auth)/_components/user-form';

export type UpdateProfileData = Omit<UserFormValues, 'password' | 'rePassword'>;

export async function updateProfile(data: UpdateProfileData) {
  // Token from the http only cookie
  const jwt = await getToken();

  const response = await fetch(`${process.env.API_URL}/auth/editProfile`, {
    method: 'PUT',
    body: JSON.stringify(data),
    headers: {
      ...API_HEADER,
      token: jwt?.accessToken ?? '',
    },
    cache: 'no-store',
  });

  const payload: ApiResponse<{ message: string }> = await response.json();
  return payload;
}
