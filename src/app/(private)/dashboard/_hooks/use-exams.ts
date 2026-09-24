import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { getExams } from "../_api/exams";

const ONE_HOUR = 1000 * 60 * 60;
const EXAMS_LIMIT = 3;

export const EXAMS_QUERY_KEY = ['exams'];

export function useExams() {
  return useInfiniteQuery({
    queryKey: EXAMS_QUERY_KEY,
    queryFn: async ({ pageParam }) => {
      const payload = await getExams(pageParam, EXAMS_LIMIT);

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
    staleTime: ONE_HOUR,
    // Keep the cache at least as long as it is fresh
    gcTime: ONE_HOUR,
  });
}

// Call after any exam create/update/delete to drop the cache and refetch
export function useInvalidateExams() {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: EXAMS_QUERY_KEY });
}
