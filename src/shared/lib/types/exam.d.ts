export type Exam = {
  _id: string;
  title: string;
  duration: number; // in minutes
  subject: string;
  numberOfQuestions: number;
  active: boolean;
  createdAt: string; // ISO date string
  // Not verified against the API yet, rename to match the response if needed
  image?: string;
  description?: string;
};

export type PaginationMetadata = {
  currentPage: number;
  numberOfPages: number;
  limit: number;
};

export type ExamsResponse = {
  metadata: PaginationMetadata;
  exams: Exam[];
};
