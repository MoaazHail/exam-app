import React from 'react'
import Header from '../_components/header'
import { BookOpenCheck } from 'lucide-react'
import ExamsList from './_components/exams-list'
import { PRIVATE_URL } from '@/shared/lib/constants'

type PageProps = {
  params: {
    subject: string;
  }
}
export default function Page({ params }: PageProps) {
  
  return (
    <section className= "flex flex-col justify-center items-center px-4 sm:px-6">
      <Header label="Exams" isBack={PRIVATE_URL.DIPLOMAS} icon={<BookOpenCheck className="size-8" />} />

      <ExamsList subject={params.subject} />
    </section>
  )
}
