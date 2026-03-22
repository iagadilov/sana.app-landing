import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  animation: 'fadeUp' | 'fadeIn' | 'scaleUp' | 'slideLeft' | 'slideRight';
  trigger?: string;
  start?: string;
  end?: string;
  stagger?: number;
  delay?: number;
  duration?: number;
}

const ANIMATIONS = {
  fadeUp: { y: 60, opacity: 0 },
  fadeIn: { opacity: 0 },
  scaleUp: { scale: 0.8, opacity: 0 },
  slideLeft: { x: -100, opacity: 0 },
  slideRight: { x: 100, opacity: 0 },
};

export function useScrollAnimation<T extends HTMLElement>(options: ScrollAnimationOptions) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = options.stagger ? el.children : el;
    const from = ANIMATIONS[options.animation];

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        ...from,
        duration: options.duration ?? 0.8,
        delay: options.delay ?? 0,
        stagger: options.stagger ?? 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: options.start ?? 'top 80%',
          end: options.end ?? 'bottom 20%',
          toggleActions: 'play none none none',
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}
