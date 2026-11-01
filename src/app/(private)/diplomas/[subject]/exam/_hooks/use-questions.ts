'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { QUESTIONS_QUERY_KEY, QUESTIONS_STALE_TIME } from '@/shared/lib/constants';
import { CheckAnswersPayload } from '@/shared/lib/types/question';
import { checkAnswers, getQuestionsByExamId } from '../_api/questions';

// Every question of a single exam
export function useQuestions(examId: string) {
  return useQuery({
    queryKey: [...QUESTIONS_QUERY_KEY, examId],
    queryFn: async () => {
      const payload = await getQuestionsByExamId(examId);

      // Handle Error Response
      if ('code' in payload) {
        throw new Error(payload.message);
      }

      return payload;
    },
    enabled: Boolean(examId),

    // Fresh for 1 hour, counted from the last successful fetch
    staleTime: QUESTIONS_STALE_TIME,
    // Keep the cache at least as long as it is fresh
    gcTime: QUESTIONS_STALE_TIME,
    // The questions can't change while the user is answering them
    refetchOnWindowFocus: false,
  });
}

// Send the attempt to the backend, the result screen is built from the questions themselves
export function useCheckAnswers() {
  return useMutation({
    mutationFn: async (body: CheckAnswersPayload) => {
      const payload = await checkAnswers(body);

      // Handle Error Response
      if ('code' in payload) {
        throw new Error(payload.message);
      }

      return payload;
    },
  });
}
