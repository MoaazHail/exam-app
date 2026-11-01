'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/lib/utils/tailwind-cn';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

interface CalendarProps {
  selected?: Date | null;
  onSelect: (date: Date) => void;
  disablePast?: boolean;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const isSameDay = (a: Date, b: Date) => a.getTime() === b.getTime();

export default function Calendar({ selected, onSelect, disablePast = true }: CalendarProps) {
  const today = startOfDay(new Date());
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leadingBlanks = month.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells: (Date | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, monthIndex, i + 1)),
  ];

  const changeMonth = (delta: number) => setMonth(new Date(year, monthIndex + delta, 1));

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <Button type="button" variant="outline" size="icon" onClick={() => changeMonth(-1)} aria-label="Previous month">
          <ChevronLeft className="size-4" />
        </Button>
        <span className="font-semibold">
          {month.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
        </span>
        <Button type="button" variant="outline" size="icon" onClick={() => changeMonth(1)} aria-label="Next month">
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 text-center text-xs text-muted-foreground mb-1">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1">{day}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((date, i) =>
          date ? (
            <button
              key={i}
              type="button"
              disabled={disablePast && date < today}
              onClick={() => onSelect(date)}
              className={cn(
                'h-9 text-sm hover:bg-accent disabled:opacity-30 disabled:pointer-events-none',
                isSameDay(date, today) && 'border border-blue-600',
                selected && isSameDay(date, selected) && 'bg-blue-600 text-white hover:bg-blue-600'
              )}
            >
              {date.getDate()}
            </button>
          ) : (
            <span key={i} />
          )
        )}
      </div>
    </div>
  );
}
