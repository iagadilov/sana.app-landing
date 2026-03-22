import { useState, useRef, useEffect, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { Button } from '@/components/ui';
import { calculateBMR, calculateTDEE, calculateMacros } from '@/utils/calories';
import type { Gender, ActivityLevel, Goal } from '@/utils/calories';
import { DonutChart } from './DonutChart';

interface CalculatorResult {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

interface CalculatorProps {
  onComplete: (result: CalculatorResult) => void;
}

const ACTIVITY_OPTIONS: ActivityLevel[] = ['sedentary', 'light', 'moderate', 'active', 'veryActive'];
const GOAL_OPTIONS: Goal[] = ['lose', 'maintain', 'gain'];

const INPUT_CLASS =
  'w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-xl px-4 py-3 text-[var(--text-primary)] min-h-[44px] outline-none focus:border-primary-500 transition-colors';

interface Validation {
  age: string | null;
  weight: string | null;
  height: string | null;
}

function validate(age: string, weight: string, height: string): Validation {
  const a = Number(age);
  const w = Number(weight);
  const h = Number(height);
  return {
    age: age && (a < 10 || a > 120) ? '10–120' : null,
    weight: weight && (w < 20 || w > 300) ? '20–300' : null,
    height: height && (h < 50 || h > 250) ? '50–250' : null,
  };
}

function isFormValid(age: string, weight: string, height: string, errors: Validation): boolean {
  return (
    !!age && !!weight && !!height &&
    !errors.age && !errors.weight && !errors.height
  );
}

export function Calculator({ onComplete }: CalculatorProps) {
  const { t } = useTranslation();
  const resultRef = useRef<HTMLDivElement>(null);

  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [goal, setGoal] = useState<Goal>('maintain');
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const errors = validate(age, weight, height);
  const valid = isFormValid(age, weight, height, errors);

  useEffect(() => {
    if (result && resultRef.current) {
      gsap.fromTo(resultRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
    }
  }, [result]);

  function handleCalculate(e: FormEvent) {
    e.preventDefault();
    if (!valid) return;

    const bmr = calculateBMR(gender, Number(weight), Number(height), Number(age));
    const tdee = calculateTDEE(bmr, activity, goal);
    const calories = Math.round(tdee);
    const macros = calculateMacros(calories);
    setResult({ calories, ...macros });
  }

  return (
    <form onSubmit={handleCalculate} className="space-y-5">
      {/* Gender toggle */}
      <div>
        <label className="block text-sm text-[var(--text-secondary)] mb-2">{t('demo.gender')}</label>
        <div className="flex gap-2">
          {(['male', 'female'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              className={`flex-1 min-h-[44px] rounded-xl font-medium transition-all ${
                gender === g
                  ? 'bg-primary-600 text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t(`demo.${g}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Age / Height / Weight — 2-col on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NumberField label={t('demo.age')} value={age} onChange={setAge} error={errors.age} />
        <NumberField label={t('demo.height')} value={height} onChange={setHeight} error={errors.height} />
        <NumberField label={t('demo.weight')} value={weight} onChange={setWeight} error={errors.weight} />
      </div>

      {/* Activity level */}
      <div>
        <label className="block text-sm text-[var(--text-secondary)] mb-2">{t('demo.activity')}</label>
        <div className="flex flex-wrap gap-2">
          {ACTIVITY_OPTIONS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setActivity(lvl)}
              className={`px-3 py-2 min-h-[44px] rounded-xl text-sm font-medium transition-all ${
                activity === lvl
                  ? 'bg-primary-600 text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t(`demo.activityLevels.${lvl}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Goal */}
      <div>
        <label className="block text-sm text-[var(--text-secondary)] mb-2">{t('demo.goalLabel')}</label>
        <div className="flex gap-2">
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGoal(g)}
              className={`flex-1 min-h-[44px] rounded-xl font-medium transition-all ${
                goal === g
                  ? 'bg-primary-600 text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t(`demo.goals.${g}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Calculate button */}
      <Button type="submit" size="lg" className="w-full" disabled={!valid}>
        {t('demo.calculate')}
      </Button>

      {/* Result card */}
      {result && (
        <div ref={resultRef} className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-6">
            <DonutChart
              calories={result.calories}
              protein={result.protein}
              fat={result.fat}
              carbs={result.carbs}
              className="w-28 h-28 shrink-0"
            />
            <div>
              <p className="text-sm text-[var(--text-secondary)]">{t('demo.yourNorm')}</p>
              <p className="text-3xl font-bold text-[var(--text-primary)]">
                {result.calories} <span className="text-lg font-normal text-[var(--text-secondary)]">{t('demo.kcal')}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <MacroCard label={t('demo.protein')} grams={result.protein} color="text-primary-400" />
            <MacroCard label={t('demo.fat')} grams={result.fat} color="text-yellow-400" />
            <MacroCard label={t('demo.carbs')} grams={result.carbs} color="text-green-400" />
          </div>

          <Button type="button" size="lg" className="w-full" onClick={() => onComplete(result)}>
            {t('demo.nextStep')}
          </Button>
        </div>
      )}
    </form>
  );
}

function NumberField({ label, value, onChange, error }: { label: string; value: string; onChange: (v: string) => void; error: string | null }) {
  return (
    <div>
      <label className="block text-sm text-[var(--text-secondary)] mb-2">{label}</label>
      <input
        type="number"
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${INPUT_CLASS} ${error ? 'border-red-500' : ''}`}
      />
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

function MacroCard({ label, grams, color }: { label: string; grams: number; color: string }) {
  return (
    <div className="bg-[var(--bg-secondary)] rounded-xl py-3 px-2">
      <p className={`text-lg font-bold ${color}`}>{grams}g</p>
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>
    </div>
  );
}
