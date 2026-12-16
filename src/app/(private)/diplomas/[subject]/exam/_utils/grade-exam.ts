import { CheckedAnswer, ExamResult, Question } from '@/shared/lib/types/question';

/**
 * The answers sent to /questions/check: every question of the exam.
 * An unanswered question gets a key that isn't the correct one, so the backend counts it as wrong too.
 */
export function buildSubmittedAnswers(questions: Question[], answers: Record<string, string>): CheckedAnswer[] {
  return questions.map((question) => ({
    questionId: question._id,
    correct:
      answers[question._id] ??
      question.answers.find((answer) => answer.key !== question.correct)?.key ??
      '',
  }));
}

/**
 * Grades the attempt on the client. The questions endpoint already returns the
 * correct key for every question, so the review screen never has to wait for
 * /questions/check (which is still called, to record the attempt).
 */
export function gradeExam(questions: Question[], answers: Record<string, string>): ExamResult {
  const results = questions.map((question) => {
    const userAnswerKey = answers[question._id] ?? null;

    return {
      question,
      userAnswerKey,
      correctAnswerKey: question.correct,
      isCorrect: userAnswerKey === question.correct,
    };
  });

  const correct = results.filter((result) => result.isCorrect).length;

  return {
    results,
    correct,
    // Unanswered questions count as wrong
    wrong: results.length - correct,
    total: results.length,
  };
}

// The text of an answer key ("A2"), falls back to the key when the answer is missing
export function getAnswerText(question: Question, answerKey: string | null) {
  if (!answerKey) return '';

  return question.answers.find((answer) => answer.key === answerKey)?.answer ?? answerKey;
}

// mm:ss
export function formatDuration(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
