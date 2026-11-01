import { LANDING_AUDIENCES } from '../_constants/landing.constant';
import SectionHeading from './section-heading';

export default function Community() {
  return (
    <section id="community" className="bg-blue-50 py-20 scroll-mt-16">
      <div className="container">
        <SectionHeading
          eyebrow="Who joins us"
          title="Built for everyone who learns, teaches, and assesses"
          description="From a single classroom to a whole network of schools, Exam App grows with you."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LANDING_AUDIENCES.map((audience) => (
            <article key={audience.title} className="bg-background border p-6 flex gap-4">
              <div className="h-fit border border-blue-600 text-blue-600 p-2">
                <audience.icon size={24} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold text-lg text-blue-600">{audience.title}</h3>
                <p className="text-muted-foreground">{audience.paragraph}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
