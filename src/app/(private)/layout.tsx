import Sidebar from '../../shared/layout/sidebar/sidebar';

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Content */}
      {/* pt-16 leaves room for the fixed mobile topbar, which is hidden from md up */}
      <section className="min-h-screen pt-16 md:pt-0 md:ml-64">

        {/* Children */}
        {children}
      </section>
    </div>
  );
}
