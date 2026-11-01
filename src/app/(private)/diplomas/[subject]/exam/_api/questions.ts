'use server';

import { API_HEADER } from '@/shared/lib/constants';
import { CheckAnswersPayload, CheckAnswersResponse, QuestionsResponse } from '@/shared/lib/types/question';
import { getToken } from '@/shared/lib/utils/manage-token';

// Every question of a single exam
export async function getQuestionsByExamId(examId: string) {
  // Token from the next-auth session cookie
  const jwt = await getToken();

  const response = await fetch(`${process.env.API_URL}/questions?exam=${examId}`, {
    headers: {
      ...API_HEADER,
      token: jwt?.accessToken ?? '',
    },
    // Caching is handled by react-query on the client
    cache: 'no-store',
  });

  const payload: ApiResponse<QuestionsResponse> = await response.json();

  return payload;
}

// Send the picked answers to the backend for grading
export async function checkAnswers(body: CheckAnswersPayload) {
  const jwt = await getToken();

  const response = await fetch(`${process.env.API_URL}/questions/check`, {
    method: 'POST',
    headers: {
      ...API_HEADER,
      token: jwt?.accessToken ?? '',
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  const payload: ApiResponse<CheckAnswersResponse> = await response.json();

  return payload;
}
