import { LANDING_FEATURES } from '../_constants/landing.constant';
import SectionHeading from './section-heading';

export default function About() {
  return (
    <section id="about" className="container py-20 scroll-mt-16">
      <SectionHeading
        eyebrow="About us"
        title="We believe every exam should be a step forward"
        description="We started Exam App because preparation was stressful, scattered, and hard to measure. Our mission is to make assessment simple, fair, and genuinely useful, so people spend less time worrying and more time learning."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LANDING_FEATURES.map((feature) => (
          <article key={feature.title} className="border p-6 flex flex-col gap-4 hover:border-blue-600 transition-colors">
            <div className="w-fit border border-blue-600 text-blue-600 p-2">
              <feature.icon size={24} />
            </div>
            <h3 className="font-semibold text-xl">{feature.title}</h3>
            <p className="text-muted-foreground">{feature.paragraph}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
