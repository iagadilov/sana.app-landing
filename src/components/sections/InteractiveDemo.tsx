import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionHeading, Button } from '@/components/ui';
import { Calculator } from '@/components/demo/Calculator';
import { MiniDiary } from '@/components/demo/MiniDiary';

interface CalcResult {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export function InteractiveDemo() {
  const { t } = useTranslation();
  const [step, setStep] = useState<1 | 2>(1);
  const [result, setResult] = useState<CalcResult | null>(null);

  const handleComplete = (r: CalcResult) => {
    setResult(r);
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  return (
    <section id="demo" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={t('demo.title')}
          subtitle={t('demo.subtitle')}
        />

        <div className="relative">
          <div
            className={`transition-opacity duration-500 ${
              step === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'
            }`}
          >
            <Calculator onComplete={handleComplete} />
          </div>

          <div
            className={`transition-opacity duration-500 ${
              step === 2 ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'
            }`}
          >
            {result && (
              <>
                <MiniDiary
                  targetCalories={result.calories}
                  targetProtein={result.protein}
                  targetFat={result.fat}
                  targetCarbs={result.carbs}
                />
                <div className="mt-6 text-center">
                  <Button variant="ghost" onClick={handleBack}>
                    {t('demo.backToCalculator')}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
