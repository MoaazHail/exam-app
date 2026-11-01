import { Exam } from './exam';
import { Subject } from './subject';

export interface QuestionsResponse {
  message: string;
  questions: Question[];
}

export interface Question {
  _id: string;
  question: string;
  answers: Answer[];
  type: QuestionType;
  correct: string;
  subject: Subject | null;
  exam: Exam;
  createdAt: string;
}

export interface Answer {
  answer: string;
  key: string;
}

export type QuestionType = 'single_choice';

// What the user picked for a single question, the shape /questions/check expects
export type CheckedAnswer = {
  questionId: string;
  correct: string;
};

export type CheckAnswersPayload = {
  answers: CheckedAnswer[];
  // Minutes spent on the exam
  time: number;
};

export type WrongQuestion = {
  QID: string;
  Question: string;
  correctAnswer: string;
  inCorrectAnswer?: string;
};

export type CheckAnswersResponse = {
  message: string;
  correct: number;
  wrong: number;
  total: number | string;
  WrongQuestions?: WrongQuestion[];
};

// The graded exam, built on the client from the questions and the user's answers
export type QuestionResult = {
  question: Question;
  userAnswerKey: string | null;
  correctAnswerKey: string;
  isCorrect: boolean;
};

export type ExamResult = {
  results: QuestionResult[];
  correct: number;
  wrong: number;
  total: number;
};
