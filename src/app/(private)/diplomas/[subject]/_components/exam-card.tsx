'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CircleHelp, MoveRight, Timer } from 'lucide-react';
import { Exam } from '@/shared/lib/types/exam';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { PRIVATE_URL } from '@/shared/lib/constants/pages.constants';

type ExamCardProps = {
  exam: Exam;
  subject: string;
};

export default function ExamCard({ exam, subject }: ExamCardProps) {
  // State
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);

  // Show "See More" only when the description overflows its clamp
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = descriptionRef.current;
    if (!el || expanded) return;

    const check = () => setIsTruncated(el.scrollHeight > el.clientHeight);
    check();

    const observer = new ResizeObserver(check);
    observer.observe(el);

    return () => observer.disconnect();
  }, [exam.description, expanded]);

  return (
    <article className="group relative flex gap-4 p-4 bg-blue-50 border border-dashed border-transparent hover:border-blue-300 transition-colors">
      {/* Image */}
      <div className="relative shrink-0 size-20 sm:size-24 bg-blue-100 border border-blue-300">
        {exam.image && (
          <Image
            src={exam.image}
            alt={exam.title}
            fill
            sizes="96px"
            className="object-contain p-2"
          />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap justify-between items-start gap-2">
          <h3 className="text-xl font-semibold text-blue-600">{exam.title}</h3>

          <div className="flex items-center text-sm text-gray-800">
            <span className="flex items-center gap-1.5 pe-2">
              <CircleHelp className="size-5" />
              {exam.numberOfQuestions} Questions
            </span>
            <span className="flex items-center gap-1.5 ps-2 border-s border-gray-300">
              <Timer className="size-5" />
              {exam.duration} minutes
            </span>
          </div>
        </div>

        {exam.description && (
          <div className="relative mt-2">
            <p
              ref={descriptionRef}
              className={cn('text-sm leading-relaxed text-gray-500', !expanded && 'line-clamp-4')}
            >
              {exam.description}
            </p>

            {(isTruncated || expanded) && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className={cn(
                  'text-sm font-semibold text-gray-800 hover:text-blue-600',
                  // Sit on the last line of the clamped text
                  !expanded && 'absolute bottom-0 end-0 ps-1 bg-blue-50',
                )}
              >
                {expanded ? 'See Less' : 'See More'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Start, shown on hover */}
      <Link
        href={`${PRIVATE_URL.DIPLOMAS}/${subject}/exam?examId=${exam._id}`}
        className="absolute bottom-4 end-4 flex items-center gap-3 px-4 py-2 bg-blue-600 text-white text-sm opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto hover:bg-blue-700 transition-opacity"
      >
        START
        <MoveRight className="size-5" />
      </Link>
    </article>
  );
}
