'use client'

import { PRIVATE_URL } from '@/shared/lib/constants';
import { Subject } from '@/shared/lib/types/subject';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
type SubjectCardProps = {
  subject: Subject;
};

export default function SubjectCard({ subject }: SubjectCardProps) {
  const router = useRouter(); 
  
  // Navigate to the subject's page when the card is clicked
  function handleCardClick (subjectId: string) {
    router.push(`${PRIVATE_URL.DIPLOMAS}/${subjectId}`);
  } 

  return (
    <div className="group relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-blue-400 to-blue-900 cursor-pointer" onClick={() => handleCardClick(subject._id)}  >
      {/* Image */}
      {subject?.icon && (
        <Image
          src={subject?.icon}
          alt={subject?.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {/* Info */}
      <div className="absolute inset-x-2.5 bottom-2.5 p-4 bg-blue-600/80 backdrop-blur-sm text-white">
        <h3 className="font-semibold">{subject?.name}</h3>
      </div>
    </div>
  );
}
