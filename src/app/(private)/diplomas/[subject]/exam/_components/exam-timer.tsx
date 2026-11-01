'use client';

import { cn } from '@/shared/lib/utils/tailwind-cn';
import { formatDuration } from '../_utils/grade-exam';

type ExamTimerProps = {
  remainingMs: number;
  totalMs: number;
};

const RADIUS = 26;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ExamTimer({ remainingMs, totalMs }: ExamTimerProps) {
  const progress = totalMs > 0 ? Math.min(1, Math.max(0, remainingMs / totalMs)) : 0;
  // Less than a minute left, warn the user
  const isRunningOut = remainingMs < 60 * 1000;

  return (
    <div
      className="relative shrink-0 size-16"
      role="timer"
      aria-label={`${formatDuration(remainingMs)} left`}
    >
      <svg viewBox="0 0 60 60" className="size-full -rotate-90">
        {/* Track */}
        <circle cx="30" cy="30" r={RADIUS} strokeWidth="4" className="fill-none stroke-blue-100" />

        {/* Remaining time */}
        <circle
          cx="30"
          cy="30"
          r={RADIUS}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          className={cn('fill-none transition-all duration-1000 ease-linear', isRunningOut ? 'stroke-red-600' : 'stroke-blue-600')}
        />
      </svg>

      <span
        className={cn(
          'absolute inset-0 flex items-center justify-center text-sm tabular-nums',
          isRunningOut ? 'text-red-600' : 'text-gray-800',
        )}
      >
        {formatDuration(remainingMs)}
      </span>
    </div>
  );
}
