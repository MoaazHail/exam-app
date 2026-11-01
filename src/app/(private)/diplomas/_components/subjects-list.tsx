'use client';

import { useEffect, useRef } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';
import { useSubjects } from '../_hooks/use-subjects';
import SubjectCard from './subject-card';

export default function SubjectsList() {
  // Query
  const { data, error, isPending, isError, hasNextPage, isFetchingNextPage, fetchNextPage } = useSubjects();

  // Sentinel at the end of the list, loads the next page once it's visible
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetchingNextPage) fetchNextPage();
      },
      { rootMargin: '200px' },
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Loading
  if (isPending) {
    return <Loader2 className="size-8 mx-auto my-10 animate-spin text-blue-600" />;
  }

  // Error
  if (isError) {
    return <p className="my-10 text-center text-red-600">{error.message}</p>;
  }

  const subjects = data?.pages.flatMap((page) => page.subjects) ?? [];

  // Empty
  if (subjects.length === 0) {
    return <p className="my-10 text-center text-gray-500">No subjects yet.</p>;
  }

  return (
    <div className="w-full">
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <li key={subject?._id}>
            <SubjectCard subject={subject} />
          </li>
        ))}
      </ul>

      {/* Infinite scroll */}
      <div ref={sentinelRef} className="h-4" />

      {isFetchingNextPage ? (
        <Loader2 className="size-6 mx-auto mb-6 animate-spin text-blue-600" />
      ) : (
        hasNextPage && (
          <div className="mb-6 flex flex-col items-center text-sm text-gray-500">
            Scroll to view more
            <ChevronDown className="size-4 animate-bounce" />
          </div>
        )
      )}
    </div>
  );
}
