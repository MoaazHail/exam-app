import { UserRound } from "lucide-react";
import Header from "../diplomas/_components/header";
import Sidebar from "./_components/sidebar";

type AccountingLayoutProps = {
  children: React.ReactNode;
};

export default function AccountingLayout({ children }: AccountingLayoutProps) {
  return (
    <main className="px-4 sm:px-6 pb-10">
      {/* Header */}
      <Header label="account setting" icon={<UserRound className="size-8" />} />

      {/* Tabs on top for phones, sidebar on the left from md up */}
      <div className="flex flex-col md:flex-row md:items-start gap-6">
        {/* Sidebar */}
        <Sidebar />

        {/* Content */}
        <section className="flex-1 min-w-0">
          {/* Children */}
          {children}
        </section>
      </div>
    </main>
  );
}
