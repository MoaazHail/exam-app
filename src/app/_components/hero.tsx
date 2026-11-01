import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { AUTH_URL } from '@/shared/lib/constants/pages.constants';
import { LANDING_STATS } from '../_constants/landing.constant';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-blue-50">
      {/* Decorative circles */}
      <div className="absolute -top-24 -right-24 size-96 rounded-full bg-blue-200 blur-3xl -z-0" />
      <div className="absolute -bottom-32 -left-24 size-96 rounded-full bg-blue-300/60 blur-3xl -z-0" />

      <div className="container relative z-10 flex flex-col items-center text-center py-20 md:py-32">
        <span className="border border-blue-600 text-blue-600 px-3 py-1 text-sm font-medium mb-6">
          The smart way to prepare
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold max-w-4xl leading-tight">
          Practice smart. Test sharp.{' '}
          <span className="text-blue-600">Pass with confidence.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Exam App turns preparation into progress. Take timed exams, get instant feedback, and see exactly where
          to improve, whether you are learning, teaching, or running an institution.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Button asChild size="lg">
            <Link href={AUTH_URL.REGISTER}>
              Start for free <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#about">Learn more</a>
          </Button>
        </div>

        <dl className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
          {LANDING_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-bold text-blue-600">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
