type AccountingLayoutProps = {
  children: React.ReactNode;
};

export default function AccountingLayout({ children }: AccountingLayoutProps) {
  return (
    <div className="min-h-screen">
      {/* Sidebar */}
      
      {/* Content */}
      <section className="min-h-screen mt-16 md:pt-0 md:ml-64">

        {/* Children */}
        {children}
      </section>
    </div>
  );
}
