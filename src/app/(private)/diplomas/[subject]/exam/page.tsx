import { notFound } from 'next/navigation';
import ExamRunner from './_components/exam-runner';

type PageProps = {
  params: {
    subject: string;
  };
  searchParams: {
    examId?: string;
  };
};

export default function Page({ params, searchParams }: PageProps) {
  // The exam is picked from the exams list, there is nothing to show without it
  if (!searchParams.examId) notFound();

  return (
    <section className="flex flex-col justify-center items-center px-4 sm:px-6 pb-10">
      <ExamRunner examId={searchParams.examId} subject={params.subject} />
    </section>
  );
}
