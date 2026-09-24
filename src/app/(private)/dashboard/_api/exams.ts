'use server';

import { API_HEADER } from "@/shared/lib/constants";
import { ExamsResponse } from "@/shared/lib/types/exam";
import { getToken } from "@/shared/lib/utils/manage-token";

// Get a single page of exams
export async function getExams(page: number, limit: number) {
  // Token from the next-auth session cookie
  const jwt = await getToken();

  const response = await fetch(`${process.env.API_URL}/exams?page=${page}&limit=${limit}`, {
    headers: {
      ...API_HEADER,
      token: jwt?.accessToken ?? '',
    },
    // Caching is handled by react-query on the client
    cache: 'no-store',
  });
  const payload: ApiResponse<ExamsResponse> = await response.json();
  console.log(payload);
  
  return payload;
}
