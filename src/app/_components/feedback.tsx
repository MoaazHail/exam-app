import { Quote } from 'lucide-react';
import { LANDING_FEEDBACK } from '../_constants/landing.constant';
import SectionHeading from './section-heading';

export default function Feedback() {
  return (
    <section id="feedback" className="bg-blue-50 py-20 scroll-mt-16">
      <div className="container">
        <SectionHeading
          eyebrow="Feedback"
          title="Loved by learners and educators"
          description="Here is what our community says about learning with Exam App."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LANDING_FEEDBACK.map((item) => (
            <figure key={item.name} className="bg-background border p-6 flex flex-col gap-4">
              <Quote className="size-8 text-blue-600" />
              <blockquote className="grow">{item.quote}</blockquote>
              <figcaption className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="size-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold"
                >
                  {item.name.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-sm text-muted-foreground">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
