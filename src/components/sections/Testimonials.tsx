import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/ui';

interface Testimonial {
  nameKey: string;
  quoteKey: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  { nameKey: 'testimonials.t1Name', quoteKey: 'testimonials.t1Quote', initials: 'АК' },
  { nameKey: 'testimonials.t2Name', quoteKey: 'testimonials.t2Quote', initials: 'МТ' },
  { nameKey: 'testimonials.t3Name', quoteKey: 'testimonials.t3Quote', initials: 'ДС' },
];

function TestimonialCard({ nameKey, quoteKey, initials }: Testimonial) {
  const { t } = useTranslation();

  return (
    <div className="glass rounded-2xl p-6 min-w-[320px] shrink-0">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
          {initials}
        </div>
        <span className="font-semibold text-white">{t(nameKey)}</span>
      </div>
      <p className="text-[var(--text-secondary)] text-sm italic">{t(quoteKey)}</p>
    </div>
  );
}

export function Testimonials() {
  const { t } = useTranslation();
  const cards = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={t('testimonials.title')} />

        <div className="group">
          <div
            className="flex gap-6 overflow-x-auto scroll-snap-type-x-mandatory sm:overflow-visible"
            style={{ animation: 'scroll 30s linear infinite' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.animationPlayState = 'paused';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.animationPlayState = 'running';
            }}
            onFocus={(e) => {
              e.currentTarget.style.animationPlayState = 'paused';
            }}
            onBlur={(e) => {
              e.currentTarget.style.animationPlayState = 'running';
            }}
          >
            {cards.map((testimonial, i) => (
              <TestimonialCard key={`${testimonial.nameKey}-${i}`} {...testimonial} />
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-primary-500' : 'bg-[var(--border)]'}`}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
