import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '@/components/ui';
import { PhoneMockup } from '@/components/svg/PhoneMockup';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

gsap.registerPlugin(ScrollTrigger);

interface Step {
  num: number;
  titleKey: string;
  descKey: string;
}

const STEPS: Step[] = [
  { num: 1, titleKey: 'howItWorks.step1Title', descKey: 'howItWorks.step1Desc' },
  { num: 2, titleKey: 'howItWorks.step2Title', descKey: 'howItWorks.step2Desc' },
  { num: 3, titleKey: 'howItWorks.step3Title', descKey: 'howItWorks.step3Desc' },
];

function CalculatorScreen() {
  return (
    <div style={{ padding: 16, color: '#fff', fontSize: 13, fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Калькулятор КБЖУ</div>
      {['Возраст', 'Рост (см)', 'Вес (кг)'].map((label) => (
        <div key={label} style={{ marginBottom: 8 }}>
          <div style={{ color: '#9ca3af', fontSize: 11, marginBottom: 2 }}>{label}</div>
          <div
            style={{
              background: '#1f2937',
              borderRadius: 8,
              padding: '6px 10px',
              color: '#e5e7eb',
            }}
          >
            {label === 'Возраст' ? '25' : label.includes('Рост') ? '175' : '70'}
          </div>
        </div>
      ))}
      <div
        style={{
          marginTop: 12,
          background: '#7c3aed',
          borderRadius: 10,
          padding: '8px 0',
          textAlign: 'center',
          fontWeight: 600,
          fontSize: 13,
        }}
      >
        Рассчитать
      </div>
      <div
        style={{
          marginTop: 14,
          background: '#1f2937',
          borderRadius: 12,
          padding: 12,
          textAlign: 'center',
        }}
      >
        <div style={{ color: '#9ca3af', fontSize: 11 }}>Твоя норма</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: '#a78bfa' }}>2 150</div>
        <div style={{ color: '#9ca3af', fontSize: 11 }}>ккал / день</div>
      </div>
    </div>
  );
}

function DiaryScreen() {
  const meals = [
    { name: 'Завтрак', kcal: 420, color: '#f59e0b' },
    { name: 'Обед', kcal: 680, color: '#10b981' },
    { name: 'Ужин', kcal: 540, color: '#6366f1' },
  ];

  return (
    <div style={{ padding: 16, color: '#fff', fontSize: 13, fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Дневник питания</div>
      <div
        style={{
          background: '#1f2937',
          borderRadius: 12,
          padding: 12,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ color: '#9ca3af', fontSize: 11 }}>Сегодня</span>
          <span style={{ fontSize: 11 }}>1 640 / 2 150 ккал</span>
        </div>
        <div style={{ background: '#374151', borderRadius: 6, height: 8, overflow: 'hidden' }}>
          <div
            style={{
              width: '76%',
              height: '100%',
              background: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
              borderRadius: 6,
            }}
          />
        </div>
      </div>
      {meals.map((meal) => (
        <div
          key={meal.name}
          style={{
            background: '#1f2937',
            borderRadius: 10,
            padding: '10px 12px',
            marginBottom: 8,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ width: 4, height: 28, borderRadius: 2, background: meal.color }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{meal.name}</div>
            <div style={{ color: '#9ca3af', fontSize: 11 }}>{meal.kcal} ккал</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function InsightScreen() {
  return (
    <div style={{ padding: 16, color: '#fff', fontSize: 13, fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Инсайты</div>
      <div
        style={{
          background: '#1f2937',
          borderRadius: 14,
          padding: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: '#7c3aed33',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
            }}
          >
            💡
          </div>
          <span style={{ fontWeight: 600, fontSize: 13 }}>Инсайт дня</span>
        </div>
        <div style={{ color: '#d1d5db', fontSize: 12, lineHeight: 1.5 }}>
          Тебе не хватает белка — попробуй добавить яйца или творог на завтрак.
          Это поможет дольше чувствовать сытость.
        </div>
        <div
          style={{
            marginTop: 12,
            display: 'flex',
            gap: 8,
          }}
        >
          {['Белки ↓', 'Завтрак', 'Улучшение'].map((tag) => (
            <span
              key={tag}
              style={{
                background: '#7c3aed22',
                color: '#a78bfa',
                fontSize: 10,
                padding: '3px 8px',
                borderRadius: 6,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div
        style={{
          background: '#1f2937',
          borderRadius: 14,
          padding: 16,
          marginTop: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: '#10b98133',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
            }}
          >
            ✅
          </div>
          <span style={{ fontWeight: 600, fontSize: 13 }}>Хорошая привычка</span>
        </div>
        <div style={{ color: '#d1d5db', fontSize: 12, lineHeight: 1.5 }}>
          3 дня подряд ты ешь в рамках нормы — так держать!
        </div>
      </div>
    </div>
  );
}

const SCREENS = [CalculatorScreen, DiaryScreen, InsightScreen];

function StepBadge({ num }: { num: number }) {
  return (
    <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold shrink-0">
      {num}
    </div>
  );
}

function DesktopLayout() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1,
        },
      });

      // Step 1 -> Step 2
      tl.to('.step-1', { opacity: 0, y: -30 })
        .fromTo('.step-2', { opacity: 0, y: 30 }, { opacity: 1, y: 0 })
        .to('.screen-1', { opacity: 0 }, '<')
        .fromTo('.screen-2', { opacity: 0 }, { opacity: 1 }, '<');

      // Step 2 -> Step 3
      tl.to('.step-2', { opacity: 0, y: -30 })
        .fromTo('.step-3', { opacity: 0, y: 30 }, { opacity: 1, y: 0 })
        .to('.screen-2', { opacity: 0 }, '<')
        .fromTo('.screen-3', { opacity: 0 }, { opacity: 1 }, '<');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="hidden lg:block min-h-screen">
      <div className="max-w-6xl mx-auto px-8 pt-24">
        <SectionHeading title={t('howItWorks.title')} />

        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left: step text */}
          <div className="relative h-[300px]">
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                className={`step-${i + 1} absolute inset-0 flex flex-col justify-center gap-4`}
                style={i > 0 ? { opacity: 0 } : undefined}
              >
                <StepBadge num={step.num} />
                <h3 className="text-2xl font-bold text-white">
                  {t(step.titleKey)}
                </h3>
                <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
                  {t(step.descKey)}
                </p>
              </div>
            ))}
          </div>

          {/* Right: phone mockup */}
          <div className="flex justify-center">
            <div className="relative w-[280px]">
              <PhoneMockup>
                {SCREENS.map((Screen, i) => (
                  <div
                    key={i}
                    className={`screen-${i + 1}`}
                    style={{
                      position: i === 0 ? 'relative' : 'absolute',
                      inset: 0,
                      opacity: i === 0 ? 1 : 0,
                    }}
                  >
                    <Screen />
                  </div>
                ))}
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileLayout() {
  const { t } = useTranslation();
  const timelineRef = useScrollAnimation<HTMLDivElement>({
    animation: 'fadeUp',
    stagger: 0.15,
  });

  return (
    <div className="lg:hidden">
      <div className="max-w-md mx-auto px-4 sm:px-6">
        <SectionHeading title={t('howItWorks.title')} />

        <div ref={timelineRef} className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-primary-600/30" />

          {STEPS.map((step, i) => {
            const Screen = SCREENS[i];
            return (
              <div key={step.num} className="relative pb-12 last:pb-0">
                {/* Badge on the line */}
                <div className="absolute -left-8">
                  <StepBadge num={step.num} />
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-5 ml-4">
                  <h3 className="text-lg font-bold text-white mb-2">
                    {t(step.titleKey)}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-4">
                    {t(step.descKey)}
                  </p>
                  <div className="w-48 mx-auto">
                    <PhoneMockup>
                      <Screen />
                    </PhoneMockup>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-0">
      <DesktopLayout />
      <MobileLayout />
    </section>
  );
}
