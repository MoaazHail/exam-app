import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Exam App',
  description:
    'Prepare for your next technical interview with our interactive HTML, CSS, and JavaScript exam app. Test your skills, track your progress, and master key concepts with hundreds of practice questions. Start your free exam today and get ready to ace your interviews !',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
