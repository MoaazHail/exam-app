import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { SubjectsResponse } from "@/shared/lib/types/subject";
import { getPrivateApi } from "@/app/api/private.api";
import { SUBJECTS_LIMIT, SUBJECTS_QUERY_KEY, SUBJECTS_STALE_TIME } from "@/shared/lib/constants/react-query.constants";


export function useSubjects() {
  return useInfiniteQuery({
    queryKey: SUBJECTS_QUERY_KEY,
    queryFn: async ({ pageParam }) => {
      // const payload = await getSubjects(pageParam, SUBJECTS_LIMIT);
      const payload = await getPrivateApi<SubjectsResponse>('subjects', { pages: { page: pageParam, limit: SUBJECTS_LIMIT } });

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
    staleTime: SUBJECTS_STALE_TIME,
    // Keep the cache at least as long as it is fresh
    gcTime: SUBJECTS_STALE_TIME,
  });
}

// Call after any subject create/update/delete to drop the cache and refetch
export function useInvalidateSubjects() {
  const queryClient = useQueryClient();

  return () => queryClient.invalidateQueries({ queryKey: SUBJECTS_QUERY_KEY });
}
