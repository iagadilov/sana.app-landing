import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  const ref = useScrollAnimation<HTMLDivElement>({ animation: 'fadeUp' });

  return (
    <div ref={ref} className="text-center mb-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4">{title}</h2>
      {subtitle && <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
