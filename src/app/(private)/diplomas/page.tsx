import { GraduationCap } from "lucide-react";
import Header from "./_components/header";
import ExamsList from "./_components/subjects-list";

export default function page() {
  return (
    <main className="flex flex-col justify-center items-center px-4 sm:px-6">
      <Header label="Diplomas" icon={<GraduationCap className="size-8" />} />

      {/* Exams */}
      <ExamsList />
    </main>
  );
}
