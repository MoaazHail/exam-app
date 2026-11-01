// LocalStorage key holding one exam attempt, so a refresh keeps the timer and the picked answers
const EXAM_SESSION_KEY = (examId: string) => `examSession:${examId}`;

// Used when the API doesn't send a duration for the exam
const DEFAULT_EXAM_DURATION_MINUTES = 30;

export { EXAM_SESSION_KEY, DEFAULT_EXAM_DURATION_MINUTES };
