import { UserRound } from "lucide-react";
import Header from "../diplomas/_components/header";
import Sidebar from "./_components/sidebar";

type AccountingLayoutProps = {
  children: React.ReactNode;
};

export default function AccountingLayout({ children }: AccountingLayoutProps) {
  return (
    <main>
      {/* Header */}
      <Header label="account setting" icon={<UserRound className="size-8" />} />
      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      <section className="h-fit mt-16 md:pt-0 md:ml-96">

        {/* Children */}
        {children}
      </section>
    </main>
  );
}
