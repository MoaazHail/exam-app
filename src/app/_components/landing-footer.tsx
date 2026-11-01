import Link from 'next/link';
import { FolderCode } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { AUTH_URL } from '@/shared/lib/constants/pages.constants';

export default function LandingFooter() {
  return (
    <>
      <section className="bg-blue-600 text-white">
        <div className="container flex flex-col items-center text-center gap-6 py-16">
          <h2 className="text-2xl md:text-4xl font-bold max-w-2xl">Ready to ace your next exam?</h2>
          <p className="max-w-xl text-blue-100">Join thousands of learners and educators already using Exam App.</p>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            <Link href={AUTH_URL.REGISTER}>Create your free account</Link>
          </Button>
        </div>
      </section>

      <footer className="border-t">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 py-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 text-blue-600">
            <FolderCode className="size-6" />
            <span className="font-semibold capitalize">Exam App</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Exam App. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
