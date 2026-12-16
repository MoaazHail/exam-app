'use client';

import Link from 'next/link';
import { Compass, RotateCcw } from 'lucide-react';
import { ExamResult, QuestionResult } from '@/shared/lib/types/question';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { Button } from '@/shared/ui/button';
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { getAnswerText } from '../_utils/grade-exam';
import ScoreChart from './score-chart';
import { PRIVATE_URL } from '@/shared/lib/constants/pages.constants';

type ExamResultsProps = {
  result: ExamResult;
  subject: string;
  onRestart: () => void;
};

// One question: the answer the user picked (when it was wrong) and the correct one
function QuestionReview({ result }: { result: QuestionResult }) {
  const { question, userAnswerKey, correctAnswerKey, isCorrect } = result;

  return (
    <li className="flex flex-col gap-2.5">
      <h3 className="text-lg text-blue-600">{question.question}</h3>

      {/* Read-only, the radios only mirror what the user picked */}
      <RadioGroup value={userAnswerKey ?? ''} disabled className="gap-2.5">
        {/* The wrong pick */}
        {!isCorrect && userAnswerKey && (
          <label className="flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 opacity-100">
            <RadioGroupItem value={userAnswerKey} className="border-red-600 text-red-600 disabled:opacity-100" />
            <span className="text-gray-800 break-words">{getAnswerText(question, userAnswerKey)}</span>
          </label>
        )}

        {/* The correct answer, checked when the user got it right */}
        <label
          className={cn(
            'flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200',
            !userAnswerKey && 'border-dashed',
          )}
        >
          <RadioGroupItem
            value={correctAnswerKey}
            className="border-emerald-600 text-emerald-600 disabled:opacity-100"
          />
          <span className="text-gray-800 break-words">{getAnswerText(question, correctAnswerKey)}</span>
        </label>
      </RadioGroup>

      {/* The user skipped this one */}
      {!userAnswerKey && <p className="text-sm text-gray-500">Not answered</p>}
    </li>
  );
}

export default function ExamResults({ result, subject, onRestart }: ExamResultsProps) {
  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Score */}
        <ScoreChart correct={result.correct} wrong={result.wrong} />

        {/* Review */}
        <ScrollArea className="w-full md:flex-1 h-[60vh] md:h-[26rem] pe-4">
          <ul className="flex flex-col gap-5">
            {result.results.map((questionResult) => (
              <QuestionReview key={questionResult.question._id} result={questionResult} />
            ))}
          </ul>
        </ScrollArea>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="outline" size="lg" className="flex-1 h-12 rounded-none" onClick={onRestart}>
          <RotateCcw />
          Restart
        </Button>

        <Button size="lg" className="flex-1 h-12 rounded-none" asChild>
          <Link href={`${PRIVATE_URL.DIPLOMAS}/${subject}`}>
            <Compass />
            Explore
          </Link>
        </Button>
      </div>
    </div>
  );
}
