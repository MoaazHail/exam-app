'use client';

import { useCallback, useEffect, useState } from 'react';
import { EXAM_SESSION_KEY } from '../_constants/storage.constant';

export type ExamSession = {
  // Epoch milliseconds, so the countdown survives a refresh
  startedAt: number;
  endsAt: number;
  finishedAt: number | null;
  currentIndex: number;
  // questionId -> answer key ("A1", "A2", ...)
  answers: Record<string, string>;
  submitted: boolean;
  // Times the user left the exam tab, kept so a refresh doesn't reset it
  tabSwitches: number;
};

function createSession(durationMinutes: number): ExamSession {
  const startedAt = Date.now();

  return {
    startedAt,
    endsAt: startedAt + durationMinutes * 60 * 1000,
    finishedAt: null,
    currentIndex: 0,
    answers: {},
    submitted: false,
    tabSwitches: 0,
  };
}

function readSession(examId: string): ExamSession | null {
  try {
    const stored = localStorage.getItem(EXAM_SESSION_KEY(examId));
    if (!stored) return null;

    const session = JSON.parse(stored) as Partial<ExamSession>;

    // Ignore anything that doesn't look like a session we wrote
    if (typeof session.startedAt !== 'number' || typeof session.endsAt !== 'number') return null;

    return {
      startedAt: session.startedAt,
      endsAt: session.endsAt,
      finishedAt: session.finishedAt ?? null,
      currentIndex: session.currentIndex ?? 0,
      answers: session.answers ?? {},
      submitted: session.submitted ?? false,
      tabSwitches: session.tabSwitches ?? 0,
    };
  } catch {
    // Corrupted entry or localStorage is unavailable, start over
    return null;
  }
}

/**
 * One exam attempt, mirrored into localStorage.
 * `durationMinutes` is null until the exam is loaded, no session is started before that.
 */
export function useExamSession(examId: string, durationMinutes: number | null) {
  const [session, setSession] = useState<ExamSession | null>(null);

  // Restore the attempt, or start a new one, once the duration is known
  useEffect(() => {
    if (!examId || durationMinutes === null) return;

    setSession((current) => current ?? readSession(examId) ?? createSession(durationMinutes));
  }, [examId, durationMinutes]);

  // Keep localStorage in sync so a refresh picks up where the user left off
  useEffect(() => {
    if (!session) return;

    try {
      localStorage.setItem(EXAM_SESSION_KEY(examId), JSON.stringify(session));
    } catch {
      // Out of quota or private mode, the attempt just won't survive a refresh
    }
  }, [examId, session]);

  const selectAnswer = useCallback((questionId: string, answerKey: string) => {
    setSession((current) =>
      current ? { ...current, answers: { ...current.answers, [questionId]: answerKey } } : current,
    );
  }, []);

  const goToQuestion = useCallback((index: number) => {
    setSession((current) => (current ? { ...current, currentIndex: index } : current));
  }, []);

  const submit = useCallback(() => {
    setSession((current) =>
      current && !current.submitted ? { ...current, submitted: true, finishedAt: Date.now() } : current,
    );
  }, []);

  const recordTabSwitch = useCallback(() => {
    setSession((current) =>
      current && !current.submitted ? { ...current, tabSwitches: current.tabSwitches + 1 } : current,
    );
  }, []);

  const restart = useCallback(() => {
    if (durationMinutes === null) return;

    try {
      localStorage.removeItem(EXAM_SESSION_KEY(examId));
    } catch {
      // Nothing to clean up
    }

    setSession(createSession(durationMinutes));
  }, [examId, durationMinutes]);

  return { session, selectAnswer, goToQuestion, submit, restart, recordTabSwitch };
}
