interface CaseStudySectionProps {
  title: string;
  children: React.ReactNode;
}

export default function CaseStudySection({
  title,
  children,
}: CaseStudySectionProps) {
  return (
    <section className="border-b py-10 last:border-b-0">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>

      <div className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
        {children}
      </div>
    </section>
  );
} 