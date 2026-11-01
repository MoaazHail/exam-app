import { ExamResult, Question } from '@/shared/lib/types/question';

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
