'use client'

import { useInfiniteQuery } from "@tanstack/react-query";
import { EXAMS_LIMIT, EXAMS_QUERY_KEY, EXAMS_STALE_TIME } from "@/shared/lib/constants/react-query.constants";
import { getExamsByCategoryId } from "../_api/exams";


export function useExams(subject: string) {
  return useInfiniteQuery({
    queryKey: [EXAMS_QUERY_KEY, subject],
    queryFn: async ({ pageParam }) => {
      const payload = await getExamsByCategoryId(subject, pageParam, EXAMS_LIMIT);

      // Handle Error Response
      if ('code' in payload) {
        throw new Error(payload.message);
      }

      return payload;
    },
    initialPageParam: 1,
    getNextPageParam: ({ metadata }) =>
      metadata.currentPage < metadata.numberOfPages ? metadata.currentPage + 1 : undefined,

    // Fresh for 1 hour, counted from the last successful fetch
    staleTime: EXAMS_STALE_TIME,
    // Keep the cache at least as long as it is fresh
    gcTime: EXAMS_STALE_TIME,
  });
}
