import { useTranslation } from 'react-i18next';
import { SectionHeading } from '@/components/ui';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  PlateIcon,
  CameraIcon,
  DiaryIcon,
  TargetIcon,
  LightbulbIcon,
  BarcodeIcon,
} from '@/components/svg/FeatureIcons';

type IconComponent = React.ComponentType<{ className?: string; size?: number }>;

interface Feature {
  icon: IconComponent;
  titleKey: string;
  descKey: string;
}

const FEATURES: Feature[] = [
  { icon: PlateIcon, titleKey: 'features.kzFood', descKey: 'features.kzFoodDesc' },
  { icon: CameraIcon, titleKey: 'features.aiPhoto', descKey: 'features.aiPhotoDesc' },
  { icon: DiaryIcon, titleKey: 'features.diary', descKey: 'features.diaryDesc' },
  { icon: TargetIcon, titleKey: 'features.goal', descKey: 'features.goalDesc' },
  { icon: LightbulbIcon, titleKey: 'features.insights', descKey: 'features.insightsDesc' },
  { icon: BarcodeIcon, titleKey: 'features.barcode', descKey: 'features.barcodeDesc' },
];

export function Features() {
  const { t } = useTranslation();
  const gridRef = useScrollAnimation<HTMLDivElement>({
    animation: 'fadeUp',
    stagger: 0.1,
  });

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title={t('features.title')} />

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURES.map(({ icon: Icon, titleKey, descKey }) => (
            <div
              key={titleKey}
              className="glass rounded-2xl p-6 hover:border-primary-500/50 transition-all duration-300"
            >
              <Icon className="text-primary-500" size={32} />
              <h3 className="font-semibold text-lg text-white mt-4">
                {t(titleKey)}
              </h3>
              <p className="text-[var(--text-secondary)] text-sm mt-2">
                {t(descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
