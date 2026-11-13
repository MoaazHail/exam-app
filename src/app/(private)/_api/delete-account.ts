'use server'

import { getToken } from "@/shared/lib/utils/manage-token"
import { API_HEADER } from '@/shared/lib/constants';

export async function deleteAccount(){
  // Get token
  const jwt = await getToken();

  const response = await fetch(`${process.env.API_URL}/auth/deleteMe`, {
    method: 'DELETE',
    headers:{ ...API_HEADER, token: jwt?.accessToken ?? '' },
    cache: 'no-store'
  })

  const payload: ApiResponse<{ message: string }> = await response.json();
  
  return payload;
}