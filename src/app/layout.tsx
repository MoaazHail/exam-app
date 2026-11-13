import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import GeistMono from 'next/font/local';
import './globals.css';
import { Toaster } from '@/shared/ui/toaster';
import Providers from '@/shared/providers';
import TopProgressBar from '@/shared/components/top-progress-bar';

export const metadata: Metadata = {
  title: 'Exam App',
  description:
    'Prepare for your next technical interview with our interactive HTML, CSS, and JavaScript exam app. Test your skills, track your progress, and master key concepts with hundreds of practice questions. Start your free exam today and get ready to ace your interviews !',
  icons: '/assets/icons/Final Logo 1.png',
};
export const geistMono = GeistMono({
  src: '../../public/assets/fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
});

export const inter = Inter({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} ${inter.variable} antialiased font-geistMono`}>
        <Providers>
          {/* Top Progress Bar */}
          <TopProgressBar />

          {/* Pages */}
          {children}

          {/* Toasters */}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
