'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, CircleHelp, Loader2 } from 'lucide-react';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { Button } from '@/shared/ui/button';
import Modal from '@/shared/components/modal';
import { toast } from '@/shared/hooks/use-toast';
import Header from '../../../_components/header';
import { DEFAULT_EXAM_DURATION_MINUTES, MAX_TAB_SWITCHES } from '../_constants/storage.constant';
import { useCountdown } from '../_hooks/use-countdown';
import { useExamSession } from '../_hooks/use-exam-session';
import { useCheckAnswers, useQuestions } from '../_hooks/use-questions';
import { buildSubmittedAnswers, gradeExam } from '../_utils/grade-exam';
import ExamResults from './exam-results';
import ExamTimer from './exam-timer';
import QuestionCard from './question-card';
import { PRIVATE_URL } from '@/shared/lib/constants/pages.constants';
import { clearExamLock, registerExamSubmit, setExamLock } from '@/shared/lib/utils/exam-lock';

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
  const { session, selectAnswer, goToQuestion, submit, restart, recordTabSwitch } = useExamSession(
    examId,
    durationMinutes,
  );

  // Grading
  const { mutateAsync: sendAnswers } = useCheckAnswers();

  // Countdown, stopped once the exam is handed in
  const remainingMs = useCountdown(session && !session.submitted ? session.endsAt : null);
  const totalMs = session ? session.endsAt - session.startedAt : 0;

  const isRunning = Boolean(session && !session.submitted);
  const endsAt = session?.endsAt ?? 0;
  const startedAt = session?.startedAt ?? 0;
  const tabSwitches = session?.tabSwitches ?? 0;

  // Guards against handing the same attempt in twice (e.g. timer and logout at once)
  const isSubmittingRef = useRef(false);
  useEffect(() => {
    isSubmittingRef.current = false;
  }, [startedAt]);

  // Hand the exam in. Resolves once the backend has recorded it (or failed to).
  const handleFinish = useCallback(async () => {
    if (!session || session.submitted || isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    // Every question is sent, unanswered ones as a wrong answer
    const answers = buildSubmittedAnswers(questions, session.answers);
    // Minutes spent, at least one
    const time = Math.max(1, Math.round((Date.now() - session.startedAt) / (60 * 1000)));

    submit();
    // Unlock right away, so a logout or the "Explore" button isn't held back
    clearExamLock();

    // Record the attempt. The review below is graded on the client, so a failure here doesn't block it.
    try {
      await sendAnswers({ answers, time });
    } catch {
      // Nothing to do, the user still sees the results
    }
  }, [session, questions, submit, sendAnswers]);

  // Out of time, hand the exam in as it is
  useEffect(() => {
    if (remainingMs === 0) void handleFinish();
  }, [remainingMs, handleFinish]);

  // Let the logout button (in the sidebar) submit this exam before signing out
  useEffect(() => {
    if (!isRunning) return;

    return registerExamSubmit(handleFinish);
  }, [isRunning, handleFinish]);

  // ------------------------------ Tab switch detection ------------------------------
  const [showLeaveWarning, setShowLeaveWarning] = useState(false);

  // Count every time the page gets hidden (other tab, other app, minimized), warn when the user comes back
  useEffect(() => {
    if (!isRunning) return;

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') recordTabSwitch();
      else setShowLeaveWarning(true);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [isRunning, recordTabSwitch]);

  // Too many times away, hand the exam in
  useEffect(() => {
    if (!isRunning || tabSwitches < MAX_TAB_SWITCHES) return;

    setShowLeaveWarning(false);
    void handleFinish();
    toast({
      variant: 'destructive',
      title: 'Exam submitted',
      description: `You left the exam ${MAX_TAB_SWITCHES} times, so it was submitted automatically. Unanswered questions count as wrong.`,
    });
  }, [isRunning, tabSwitches, handleFinish]);

  // While the attempt runs, lock the user on this page (see shared/lib/utils/exam-lock.ts)

  useEffect(() => {
    if (!session) return;

    if (isRunning) {
      setExamLock({ path: window.location.pathname, examId, endsAt });
    } else {
      clearExamLock();
    }
  }, [session, isRunning, examId, endsAt]);

  // Ask before a reload or closing the tab while the attempt runs
  useEffect(() => {
    if (!isRunning) return;

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      // Older browsers need returnValue set to show the prompt
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);

    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [isRunning]);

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
        <div className="flex items-center gap-2 sm:gap-4">
          <Button
            variant={isFirst ? 'disabled' : 'outline'}
            disabled={isFirst}
            className={cn('flex-1 min-w-0 h-12 px-2 sm:px-4 rounded-none', isFirst && 'disabled:opacity-100')}
            onClick={() => goToQuestion(currentIndex - 1)}
          >
            {/* Arrows are dropped on very small screens so the labels fit next to the timer */}
            <ChevronLeft className="hidden sm:block" />
            Previous
          </Button>

          <ExamTimer remainingMs={remainingMs ?? totalMs} totalMs={totalMs} />

          <Button
            variant={selectedKey ? 'default' : 'disabled'}
            disabled={!selectedKey}
            className={cn('flex-1 min-w-0 h-12 px-2 sm:px-4 rounded-none', !selectedKey && 'disabled:opacity-100')}
            onClick={() => (isLast ? handleFinish() : goToQuestion(currentIndex + 1))}
          >
            {isLast ? 'Finish' : 'Next'}
            <ChevronRight className="hidden sm:block" />
          </Button>
        </div>
      </div>
    );
  }

  const title = examTitle ? `[${examTitle}] Questions - ${subjectName}` : 'Questions';

  return (
    <>
      {/* No back button while the exam runs, the user has to finish it first */}
      <Header
        label={title}
        isBack={isRunning ? undefined : PRIVATE_URL.DIPLOMAS}
        icon={<CircleHelp className="size-8" />}
      />

      <div className="w-full bg-white border border-gray-200 shadow-sm p-4 sm:p-6">
        {renderContent()}
      </div>

      {/* Shown when the user comes back after leaving the exam tab */}
      <Modal
        open={showLeaveWarning && isRunning}
        onOpenChange={setShowLeaveWarning}
        variant="warning"
        title="You left the exam"
        description={`You left the exam ${tabSwitches} of ${MAX_TAB_SWITCHES} times. At ${MAX_TAB_SWITCHES}, the exam is submitted automatically and unanswered questions count as wrong.`}
        footer={
          <Button className="w-full h-11 rounded-none" onClick={() => setShowLeaveWarning(false)}>
            Back to the exam
          </Button>
        }
      />
    </>
  );
}
