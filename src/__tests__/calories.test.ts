import { describe, it, expect } from 'vitest';
import { calculateBMR, calculateTDEE, calculateMacros } from '@/utils/calories';

describe('calculateBMR', () => {
  it('calculates BMR for male', () => {
    // Male, 80kg, 180cm, 25 years: 10*80 + 6.25*180 - 5*25 + 5 = 1805
    expect(calculateBMR('male', 80, 180, 25)).toBe(1805);
  });

  it('calculates BMR for female', () => {
    // Female, 60kg, 165cm, 28 years: 10*60 + 6.25*165 - 5*28 - 161 = 1330.25
    expect(calculateBMR('female', 60, 165, 28)).toBeCloseTo(1330.25);
  });
});

describe('calculateTDEE', () => {
  it('applies activity multiplier', () => {
    expect(calculateTDEE(1805, 'moderate')).toBeCloseTo(2797.75);
  });

  it('applies goal adjustment for losing', () => {
    expect(calculateTDEE(1805, 'moderate', 'lose')).toBeCloseTo(2297.75);
  });

  it('applies goal adjustment for gaining', () => {
    expect(calculateTDEE(1805, 'moderate', 'gain')).toBeCloseTo(3297.75);
  });
});

describe('calculateMacros', () => {
  it('returns protein/fat/carbs in grams', () => {
    const macros = calculateMacros(2000);
    expect(macros.protein).toBeGreaterThan(0);
    expect(macros.fat).toBeGreaterThan(0);
    expect(macros.carbs).toBeGreaterThan(0);
    const total = macros.protein * 4 + macros.fat * 9 + macros.carbs * 4;
    expect(total).toBeCloseTo(2000, -1);
  });
});
