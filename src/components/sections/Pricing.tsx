import { useTranslation } from 'react-i18next';
import { SectionHeading, Button } from '@/components/ui';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M5 10l3.5 3.5L15 7" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
      <path d="M6 6l8 8M14 6l-8 8" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface FeatureRow {
  labelKey: string;
  free: 'check' | 'cross' | string;
  pro: 'check' | string;
}

const FEATURES: FeatureRow[] = [
  { labelKey: 'pricing.diaryFeature', free: 'check', pro: 'check' },
  { labelKey: 'pricing.customFood', free: 'check', pro: 'check' },
  { labelKey: 'pricing.history', free: 'pricing.history7', pro: 'pricing.historyUnlimited' },
  { labelKey: 'pricing.barcodeFeature', free: 'pricing.barcode3', pro: 'pricing.barcodeUnlimited' },
  { labelKey: 'pricing.photoAi', free: 'cross', pro: 'check' },
  { labelKey: 'pricing.mealPlan', free: 'cross', pro: 'check' },
  { labelKey: 'pricing.weeklyCheck', free: 'cross', pro: 'check' },
  { labelKey: 'pricing.exportData', free: 'cross', pro: 'check' },
];

function FeatureItem({ icon, label }: { icon: 'check' | 'cross' | string; label: string }) {
  return (
    <li className="flex items-center gap-3">
      {icon === 'check' && <CheckIcon />}
      {icon === 'cross' && <CrossIcon />}
      <span className={icon === 'cross' ? 'text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'}>
        {label}
      </span>
    </li>
  );
}

export function Pricing() {
  const { t } = useTranslation();
  const cardsRef = useScrollAnimation<HTMLDivElement>({
    animation: 'scaleUp',
    stagger: 0.15,
  });

  const renderFeatureList = (type: 'free' | 'pro') => (
    <ul className="space-y-4 mb-8">
      {FEATURES.map(({ labelKey, free, pro }) => {
        const value = type === 'free' ? free : pro;
        const isStatus = value === 'check' || value === 'cross';
        const label = isStatus ? t(labelKey) : `${t(labelKey)}: ${t(value)}`;
        return (
          <FeatureItem
            key={labelKey}
            icon={isStatus ? value : 'check'}
            label={label}
          />
        );
      })}
    </ul>
  );

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={t('pricing.title')} />

        <div
          ref={cardsRef}
          className="flex flex-col md:flex-row gap-8"
        >
          {/* Free card */}
          <div className="glass rounded-2xl p-8 flex-1 flex flex-col">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
              {t('pricing.free')}
            </h3>
            {renderFeatureList('free')}
            <div className="mt-auto">
              <Button asCta variant="secondary">{t('nav.waitlist')}</Button>
            </div>
          </div>

          {/* Pro card */}
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 p-[1px] rounded-2xl flex-1">
            <div className="bg-[var(--bg-primary)] rounded-2xl p-8 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                  {t('pricing.pro')}
                </h3>
                <span className="bg-primary-600 text-white text-xs px-3 py-1 rounded-full">
                  {t('pricing.popular')}
                </span>
              </div>
              {renderFeatureList('pro')}
              <div className="mb-8">
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {t('pricing.priceMonthly')}
                </p>
                <p className="text-[var(--text-secondary)] mt-1">
                  {t('pricing.priceYearly')}{' '}
                  <span className="bg-primary-600/20 text-primary-400 text-xs px-2 py-0.5 rounded-full">
                    {t('pricing.savings')}
                  </span>
                </p>
              </div>
              <div className="mt-auto">
                <Button asCta>{t('nav.waitlist')}</Button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-[var(--text-muted)] mt-8">
          {t('pricing.note')}
        </p>
      </div>
    </section>
  );
}
