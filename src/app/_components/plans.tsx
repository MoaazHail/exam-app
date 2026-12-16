import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { AUTH_URL } from '@/shared/lib/constants/pages.constants';
import { cn } from '@/shared/lib/utils/tailwind-cn';
import { LANDING_PLANS } from '../_constants/landing.constant';
import SectionHeading from './section-heading';
import BookMeeting from './book-meeting';

export default function Plans() {
  return (
    <section id="plans" className="container py-20 scroll-mt-16">
      <SectionHeading
        eyebrow="Plans"
        title="Simple plans that grow with you"
        description="Start free. Upgrade when you need more power. Cancel anytime."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {LANDING_PLANS.map((plan) => (
          <article
            key={plan.name}
            className={cn(
              'relative border p-6 lg:p-8 flex flex-col gap-6 min-w-0',
              plan.highlighted && 'border-2 border-blue-600 shadow-lg md:-translate-y-2'
            )}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-8 bg-blue-600 text-white text-xs font-semibold uppercase px-3 py-1">
                Most popular
              </span>
            )}

            <div>
              <h3 className="font-semibold text-xl">{plan.name}</h3>
              <p className="text-muted-foreground text-sm">{plan.description}</p>
            </div>

            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-3xl lg:text-4xl font-bold">{plan.price}</span>
              <span className="text-sm text-muted-foreground">{plan.period}</span>
            </p>

            <ul className="flex flex-col gap-3 grow">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="size-4 mt-0.5 text-blue-600 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {
              plan.name !== 'Institution' ? (
                <Button asChild variant={plan.highlighted ? 'default' : 'outline'}>
                  <Link href={plan.name === 'Pro' ? AUTH_URL.REGISTER+'?name="Pro"': AUTH_URL.REGISTER}>Choose plan</Link>
                </Button>
              ) : (
                <BookMeeting />
              )
            }
          </article>
        ))}
      </div>
    </section>
  );
}
