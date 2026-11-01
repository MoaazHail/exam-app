'use server'

import { API_HEADER } from "@/shared/lib/constants/api.constants";
import { getToken } from "@/shared/lib/utils/manage-token";

/*
  * This file is blueprint for the private API calls that http method is GET
*/ 
type Pages = {
  page: number;
  limit: number;
}

type options = {
  pages?: Pages;
  params?: Record<string, string | number | boolean>;
}

export async function getPrivateApi<T>(endpoint: string, options: options): Promise<ApiResponse<T>> {
  // Token from the next-auth session cookie
  const jwt = await getToken();

  const response = await fetch(`${process.env.API_URL}/${endpoint}?page=${options?.pages?.page}&limit=${options?.pages?.limit}`, {
    headers: {
      ...API_HEADER,
      token: jwt?.accessToken ?? '',
    },
    // Caching is handled by react-query on the client
    cache: 'no-store',
  });

  const payload: ApiResponse<T> = await response.json();

  return payload;
}