'use client';

import { Question } from '@/shared/lib/types/question';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group';

type QuestionCardProps = {
  question: Question;
  index: number;
  total: number;
  label: string;
  selectedKey: string | null;
  onSelect: (answerKey: string) => void;
};

export default function QuestionCard({ question, index, total, label, selectedKey, onSelect }: QuestionCardProps) {
  const progress = ((index + 1) / total) * 100;

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Exam and position */}
      <div className="flex flex-wrap justify-between items-center gap-2 text-gray-500">
        <span>{label}</span>
        <span>
          Question <span className="font-bold text-blue-600">{index + 1}</span> of {total}
        </span>
      </div>

      {/* Progress */}
      <div className="h-1.5 w-full bg-blue-50">
        <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {/* Question */}
      <h2 className="text-xl sm:text-2xl font-medium text-blue-600">{question.question}</h2>

      {/* Answers */}
      <RadioGroup value={selectedKey ?? ''} onValueChange={onSelect} className="gap-2.5">
        {question.answers.map((answer) => {
          const isSelected = selectedKey === answer.key;

          return (
            <label
              key={answer.key}
              className={cn(
                'flex items-center gap-3 px-4 py-3.5 bg-gray-50 border border-transparent cursor-pointer transition-colors hover:border-blue-300',
                isSelected && 'bg-blue-50 border-blue-600',
              )}
            >
              <RadioGroupItem value={answer.key} className="border-blue-600 text-blue-600" />
              <span className="text-gray-800 break-words">{answer.answer}</span>
            </label>
          );
        })}
      </RadioGroup>
    </div>
  );
}
