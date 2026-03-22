import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { foods } from '@/utils/foods';
import { Button } from '@/components/ui';

interface MiniDiaryProps {
  targetCalories: number;
  targetProtein: number;
  targetFat: number;
  targetCarbs: number;
}

function formatNumber(n: number): string {
  return n.toLocaleString('ru-RU');
}

interface MacroBarProps {
  label: string;
  current: number;
  target: number;
  color: string;
}

function MacroBar({ label, current, target, color }: MacroBarProps) {
  const percent = target > 0 ? Math.min((current / target) * 100, 100) : 0;

  return (
    <div>
      <div className="flex justify-between text-xs text-[var(--text-secondary)] mb-1">
        <span>{label}</span>
        <span>{Math.round(current)} / {Math.round(target)} {' g'}</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-[var(--bg-card)]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function MiniDiary({ targetCalories, targetProtein, targetFat, targetCarbs }: MiniDiaryProps) {
  const { t } = useTranslation();
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);

  const toggleFood = (id: string) => {
    setSelectedFoods((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  const totals = useMemo(() => {
    let calories = 0;
    let protein = 0;
    let fat = 0;
    let carbs = 0;

    for (const id of selectedFoods) {
      const food = foods.find((f) => f.id === id);
      if (food) {
        calories += food.calories;
        protein += food.protein;
        fat += food.fat;
        carbs += food.carbs;
      }
    }

    return { calories, protein, fat, carbs };
  }, [selectedFoods]);

  const isOver = totals.calories > targetCalories;
  const caloriePercent = targetCalories > 0
    ? Math.min((totals.calories / targetCalories) * 100, 100)
    : 0;

  const calorieBarColor = isOver ? 'bg-danger-500' : 'bg-primary-500';

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-[var(--text-primary)]">
        {t('demo.diaryTitle')}
      </h3>

      <div className="flex flex-wrap gap-2">
        {foods.map((food) => {
          const isSelected = selectedFoods.includes(food.id);
          return (
            <button
              key={food.id}
              type="button"
              onClick={() => toggleFood(food.id)}
              className={`rounded-full px-4 py-2 text-sm cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'bg-primary-600/20 border border-primary-500/50 text-primary-400'
                  : 'bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]'
              }`}
            >
              {food.name} · {food.portion}
            </button>
          );
        })}
      </div>

      <div className="space-y-4 bg-[var(--bg-card)] rounded-2xl p-4 sm:p-6 border border-[var(--border)]">
        <div>
          <div className="flex justify-between text-sm text-[var(--text-secondary)] mb-2">
            <span>{t('demo.added')}</span>
            <span>
              {formatNumber(Math.round(totals.calories))} / {formatNumber(Math.round(targetCalories))} {t('demo.kcal')}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-[var(--bg-secondary,var(--bg-card))]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${calorieBarColor}`}
              style={{ width: `${caloriePercent}%` }}
            />
          </div>
        </div>

        <div className="grid gap-3">
          <MacroBar
            label={t('demo.protein')}
            current={totals.protein}
            target={targetProtein}
            color="bg-indigo-500"
          />
          <MacroBar
            label={t('demo.fat')}
            current={totals.fat}
            target={targetFat}
            color="bg-amber-500"
          />
          <MacroBar
            label={t('demo.carbs')}
            current={totals.carbs}
            target={targetCarbs}
            color="bg-green-500"
          />
        </div>

        {selectedFoods.length > 0 && (
          <p className={`text-sm font-medium ${isOver ? 'text-danger-400' : 'text-success-400'}`}>
            {isOver ? t('demo.overLimit') : t('demo.withinLimit')}
          </p>
        )}
      </div>

      <div className="text-center">
        <Button asCta size="lg">
          {t('demo.demoCta')}
        </Button>
      </div>
    </div>
  );
}
