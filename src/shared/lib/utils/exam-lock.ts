// While an exam attempt is running the user may only stay on that exam's page.
// The lock lives in a cookie so the middleware (server) and the browser can both read it.

export const EXAM_LOCK_COOKIE = 'examLock';

export type ExamLock = {
  /** Exam page path, e.g. /diplomas/123/exam */
  path: string;
  examId: string;
  /** Epoch ms, the lock is ignored after this */
  endsAt: number;
};

/** Parse the raw cookie value, null when missing, malformed or expired. */
export function parseExamLock(raw: string | undefined | null): ExamLock | null {
  if (!raw) return null;

  try {
    const lock = JSON.parse(decodeURIComponent(raw)) as Partial<ExamLock>;
    if (typeof lock.path !== 'string' || typeof lock.examId !== 'string' || typeof lock.endsAt !== 'number') return null;
    if (lock.endsAt <= Date.now()) return null;

    return { path: lock.path, examId: lock.examId, endsAt: lock.endsAt };
  } catch {
    return null;
  }
}

/** The URL of the locked exam page. */
export function examLockUrl(lock: ExamLock) {
  return `${lock.path}?examId=${encodeURIComponent(lock.examId)}`;
}

/** True when the given location is the locked exam page itself. */
export function isOnLockedExam(lock: ExamLock, pathname: string, search: string) {
  return pathname === lock.path && new URLSearchParams(search).get('examId') === lock.examId;
}

// ------------------------------ Browser only ------------------------------

// The running exam registers how to submit itself, so other parts of the app
// (e.g. logout in the sidebar) can hand it in before leaving.
let submitRunningExamHandler: (() => Promise<void>) | null = null;

export function registerExamSubmit(handler: () => Promise<void>) {
  submitRunningExamHandler = handler;

  return () => {
    if (submitRunningExamHandler === handler) submitRunningExamHandler = null;
  };
}

/** Submit the running exam (unanswered questions count as wrong). Resolves right away when none is running. */
export async function submitRunningExam() {
  await submitRunningExamHandler?.();
}

export function readExamLock() {
  const raw = document.cookie
    .split('; ')
    .find((part) => part.startsWith(`${EXAM_LOCK_COOKIE}=`))
    ?.slice(EXAM_LOCK_COOKIE.length + 1);

  return parseExamLock(raw);
}

export function setExamLock(lock: ExamLock) {
  const value = encodeURIComponent(JSON.stringify(lock));
  document.cookie = `${EXAM_LOCK_COOKIE}=${value}; path=/; expires=${new Date(lock.endsAt).toUTCString()}; samesite=lax`;
}

export function clearExamLock() {
  document.cookie = `${EXAM_LOCK_COOKIE}=; path=/; max-age=0; samesite=lax`;
}
