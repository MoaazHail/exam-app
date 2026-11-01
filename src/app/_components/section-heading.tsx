type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center max-w-2xl mx-auto mb-12">
      <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">{eyebrow}</span>
      <h2 className="text-2xl md:text-4xl font-bold">{title}</h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  );
}
