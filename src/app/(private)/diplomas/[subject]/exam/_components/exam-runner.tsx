'use client';

import { useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CircleHelp, Loader2 } from 'lucide-react';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { Button } from '@/shared/ui/button';
import Header from '../../../_components/header';
import { DEFAULT_EXAM_DURATION_MINUTES } from '../_constants/storage.constant';
import { useCountdown } from '../_hooks/use-countdown';
import { useExamSession } from '../_hooks/use-exam-session';
import { useCheckAnswers, useQuestions } from '../_hooks/use-questions';
import { gradeExam } from '../_utils/grade-exam';
import ExamResults from './exam-results';
import ExamTimer from './exam-timer';
import QuestionCard from './question-card';
import { PRIVATE_URL } from '@/shared/lib/constants/pages.constants';

type ExamRunnerProps = {
  examId: string;
  subject: string;
};

export default function ExamRunner({ examId, subject }: ExamRunnerProps) {
  // Query
  const { data, error, isPending, isError } = useQuestions(examId);
  const questions = data?.questions ?? [];

  // The exam and its subject travel with every question
  const exam = questions[0]?.exam;
  const examTitle = exam?.title ?? '';
  const subjectName = questions[0]?.subject?.name ?? '';

  // Null until the exam is loaded, no attempt is started before that
  const durationMinutes = questions.length ? exam?.duration ?? DEFAULT_EXAM_DURATION_MINUTES : null;

  // The attempt, restored from localStorage after a refresh
  const { session, selectAnswer, goToQuestion, submit, restart } = useExamSession(examId, durationMinutes);

  // Grading
  const { mutate: sendAnswers } = useCheckAnswers();

  // Countdown, stopped once the exam is handed in
  const remainingMs = useCountdown(session && !session.submitted ? session.endsAt : null);
  const totalMs = session ? session.endsAt - session.startedAt : 0;

  const handleFinish = useCallback(() => {
    if (!session || session.submitted) return;

    const answers = Object.entries(session.answers).map(([questionId, correct]) => ({ questionId, correct }));
    // Minutes spent, at least one
    const time = Math.max(1, Math.round((Date.now() - session.startedAt) / (60 * 1000)));

    submit();

    // Record the attempt. The review below is graded on the client, so a failure here doesn't block it.
    if (answers.length) {
      sendAnswers({ answers, time });
    }
  }, [session, submit, sendAnswers]);

  // Out of time, hand the exam in as it is
  useEffect(() => {
    if (remainingMs === 0) handleFinish();
  }, [remainingMs, handleFinish]);

  // Called, not rendered as a component, so the tree isn't remounted on every tick
  function renderContent() {
    // Loading
    if (isPending || (questions.length > 0 && !session)) {
      return <Loader2 className="size-8 mx-auto my-10 animate-spin text-blue-600" />;
    }

    // Error
    if (isError) {
      return <p className="my-10 text-center text-red-600">{error.message}</p>;
    }

    // Empty
    if (questions.length === 0) {
      return <p className="my-10 text-center text-gray-500">This exam has no questions yet.</p>;
    }

    if (!session) return null;

    // Results
    if (session.submitted) {
      return <ExamResults result={gradeExam(questions, session.answers)} subject={subject} onRestart={restart} />;
    }

    // A stale index (fewer questions than last time) shouldn't blow up the page
    const currentIndex = Math.min(session.currentIndex, questions.length - 1);
    const question = questions[currentIndex];
    const selectedKey = session.answers[question._id] ?? null;
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === questions.length - 1;

    return (
      <div className="flex flex-col gap-6">
        <QuestionCard
          question={question}
          index={currentIndex}
          total={questions.length}
          label={`${subjectName} - ${examTitle}`}
          selectedKey={selectedKey}
          onSelect={(answerKey) => selectAnswer(question._id, answerKey)}
        />

        {/* Navigation */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Button
            variant={isFirst ? 'disabled' : 'outline'}
            disabled={isFirst}
            className={cn('flex-1 h-12 rounded-none', isFirst && 'disabled:opacity-100')}
            onClick={() => goToQuestion(currentIndex - 1)}
          >
            <ChevronLeft />
            Previous
          </Button>

          <ExamTimer remainingMs={remainingMs ?? totalMs} totalMs={totalMs} />

          <Button
            variant={selectedKey ? 'default' : 'disabled'}
            disabled={!selectedKey}
            className={cn('flex-1 h-12 rounded-none', !selectedKey && 'disabled:opacity-100')}
            onClick={() => (isLast ? handleFinish() : goToQuestion(currentIndex + 1))}
          >
            {isLast ? 'Finish' : 'Next'}
            <ChevronRight />
          </Button>
        </div>
      </div>
    );
  }

  const title = examTitle ? `[${examTitle}] Questions - ${subjectName}` : 'Questions';

  return (
    <>
      <Header label={title} isBack={PRIVATE_URL.DIPLOMAS} icon={<CircleHelp className="size-8" />} />

      <div className="w-full bg-white border border-gray-200 shadow-sm p-5 sm:p-6">
        {renderContent()}
      </div>
    </>
  );
}
