import Image from 'next/image';
import { Exam } from '@/shared/lib/types/exam';

type ExamCardProps = {
  exam: Exam;
};

export default function ExamCard({ exam }: ExamCardProps) {
  return (
    <article className="group relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-blue-400 to-blue-900">
      {/* Image */}
      {exam.image && (
        <Image
          src={exam.image}
          alt={exam.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {/* Info */}
      <div className="absolute inset-x-2.5 bottom-2.5 p-4 bg-blue-600/80 backdrop-blur-sm text-white">
        <h3 className="font-semibold">{exam.title}</h3>

        {exam.description && (
          <p className="mt-1 text-xs leading-relaxed text-blue-50 line-clamp-2 group-hover:line-clamp-none">
            {exam.description}
          </p>
        )}
      </div>
    </article>
  );
}
