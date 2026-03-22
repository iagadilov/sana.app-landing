import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function FinalCTA() {
  const { t } = useTranslation();
  const contentRef = useScrollAnimation<HTMLDivElement>({ animation: 'fadeUp' });

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.2)_0%,_transparent_70%)]" />

      <div ref={contentRef} className="max-w-2xl mx-auto text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          {t('finalCta.title')}
        </h2>
        <p className="text-lg text-[var(--text-secondary)] mt-4 mb-8">
          {t('finalCta.subtitle')}
        </p>
        <Button asCta size="lg" pulse>
          {t('finalCta.cta')}
        </Button>
      </div>
    </section>
  );
}
