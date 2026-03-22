import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui';
import { PhoneMockup } from '@/components/svg/PhoneMockup';
import {
  MantyIcon,
  SamsaIcon,
  AppleIcon,
  CupIcon,
  BaursackIcon,
} from '@/components/svg/FoodIcons';

gsap.registerPlugin(ScrollTrigger);

function DiaryMockup() {
  return (
    <div style={{ padding: '36px 12px 12px', fontSize: '10px', color: '#f9fafb', height: '100%' }}>
      {/* Date header */}
      <div style={{ textAlign: 'center', marginBottom: 8, fontWeight: 600, fontSize: 11 }}>
        Сегодня
      </div>

      {/* Calorie ring placeholder */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            border: '6px solid #4f46e5',
            borderTopColor: '#1f2937',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 700 }}>1 240</span>
          <span style={{ fontSize: 7, color: '#9ca3af' }}>/ 2 100 kcal</span>
        </div>
      </div>

      {/* Macro bars */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, justifyContent: 'center' }}>
        {[
          { label: 'Б', pct: 60, color: '#6366f1' },
          { label: 'Ж', pct: 45, color: '#f59e0b' },
          { label: 'У', pct: 70, color: '#22c55e' },
        ].map((m) => (
          <div key={m.label} style={{ flex: 1, maxWidth: 70 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
              <span style={{ fontSize: 8, color: '#9ca3af' }}>{m.label}</span>
              <span style={{ fontSize: 8, color: '#9ca3af' }}>{m.pct}%</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: '#1f2937' }}>
              <div
                style={{
                  height: '100%',
                  width: `${m.pct}%`,
                  borderRadius: 2,
                  background: m.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Meal entries */}
      {[
        { meal: 'Завтрак', cal: 380, color: '#6366f1' },
        { meal: 'Обед', cal: 620, color: '#22c55e' },
        { meal: 'Перекус', cal: 240, color: '#f59e0b' },
      ].map((entry) => (
        <div
          key={entry.meal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 8px',
            marginBottom: 4,
            borderRadius: 8,
            background: '#111827',
          }}
        >
          <div
            style={{
              width: 4,
              height: 24,
              borderRadius: 2,
              background: entry.color,
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 9 }}>{entry.meal}</div>
            <div style={{ fontSize: 8, color: '#6b7280' }}>{entry.cal} kcal</div>
          </div>
        </div>
      ))}
    </div>
  );
}

interface FloatingIconConfig {
  Icon: React.FC<{ className?: string }>;
  className: string;
  duration: number;
  delay: number;
}

const FLOATING_ICONS: FloatingIconConfig[] = [
  {
    Icon: MantyIcon,
    className: '-top-4 -left-8 sm:-left-16 lg:-left-24 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12',
    duration: 4,
    delay: 0,
  },
  {
    Icon: SamsaIcon,
    className: 'top-12 -right-6 sm:-right-14 lg:-right-20 w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11',
    duration: 4.5,
    delay: 0.8,
  },
  {
    Icon: AppleIcon,
    className: 'bottom-24 -left-6 sm:-left-12 lg:-left-20 w-7 h-7 sm:w-9 sm:h-9 lg:w-10 lg:h-10',
    duration: 3.8,
    delay: 1.2,
  },
  {
    Icon: CupIcon,
    className: 'bottom-8 -right-4 sm:-right-10 lg:-right-16 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12',
    duration: 5,
    delay: 0.4,
  },
  {
    Icon: BaursackIcon,
    className: 'top-1/2 -left-10 sm:-left-18 lg:-left-28 w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10',
    duration: 4.2,
    delay: 1.6,
  },
];

export function Hero() {
  const { t } = useTranslation();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeUpBase = { y: 40, opacity: 0, ease: 'power3.out', duration: 0.8 };

      if (headingRef.current) {
        gsap.from(headingRef.current, { ...fadeUpBase, delay: 0 });
      }
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, { ...fadeUpBase, delay: 0.3 });
      }
      if (ctaRef.current) {
        gsap.from(ctaRef.current, { ...fadeUpBase, delay: 0.5 });
      }
      if (noteRef.current) {
        gsap.from(noteRef.current, { ...fadeUpBase, delay: 0.6 });
      }

      if (phoneRef.current) {
        gsap.from(phoneRef.current, { ...fadeUpBase, delay: 0.4, duration: 1 });

        gsap.to(phoneRef.current, {
          y: 100,
          ease: 'none',
          scrollTrigger: {
            trigger: phoneRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center pt-20 pb-16 px-4">
      {/* Background glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.15)_0%,_transparent_70%)]"
        aria-hidden="true"
      />

      {/* Text content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <h1
          ref={headingRef}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight"
        >
          {t('hero.title')}
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl"
        >
          {t('hero.subtitle')}
        </p>

        <div ref={ctaRef} className="mt-8">
          <Button asCta size="lg" pulse>
            {t('hero.cta')}
          </Button>
        </div>

        <p ref={noteRef} className="mt-4 text-sm text-[var(--text-muted)]">
          {t('hero.note')}
        </p>
      </div>

      {/* Phone mockup with floating food icons */}
      <div ref={phoneRef} className="relative z-10 mt-12 sm:mt-16">
        <PhoneMockup className="w-48 sm:w-56 lg:w-64 h-auto drop-shadow-2xl">
          <DiaryMockup />
        </PhoneMockup>

        {/* Floating food icons */}
        {FLOATING_ICONS.map(({ Icon, className, duration, delay }, i) => (
          <div
            key={i}
            className={`absolute ${className} opacity-70`}
            style={{
              animation: `float ${duration}s ease-in-out ${delay}s infinite`,
            }}
          >
            <Icon className="w-full h-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
