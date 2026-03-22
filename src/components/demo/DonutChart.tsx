interface DonutChartProps {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  className?: string;
}

const RADIUS = 45;
const STROKE = 12;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface Segment {
  color: string;
  grams: number;
  calPerGram: number;
}

const SEGMENTS: Segment[] = [
  { color: '#6366f1', grams: 0, calPerGram: 4 },  // protein
  { color: '#f59e0b', grams: 0, calPerGram: 9 },  // fat
  { color: '#22c55e', grams: 0, calPerGram: 4 },  // carbs
];

export function DonutChart({ calories, protein, fat, carbs, className = '' }: DonutChartProps) {
  const totalCal = protein * 4 + fat * 9 + carbs * 4;
  const macros = [protein, fat, carbs];

  let offset = 0;
  const circles = SEGMENTS.map((seg, i) => {
    const fraction = totalCal > 0 ? (macros[i] * seg.calPerGram) / totalCal : 0;
    const dash = fraction * CIRCUMFERENCE;
    const gap = CIRCUMFERENCE - dash;
    const currentOffset = -offset + CIRCUMFERENCE * 0.25;
    offset += dash;

    return (
      <circle
        key={i}
        cx="60"
        cy="60"
        r={RADIUS}
        fill="none"
        stroke={seg.color}
        strokeWidth={STROKE}
        strokeDasharray={`${dash} ${gap}`}
        strokeDashoffset={currentOffset}
        strokeLinecap="round"
        className="transition-all duration-700"
      />
    );
  });

  return (
    <svg viewBox="0 0 120 120" className={className}>
      <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="var(--border, #374151)" strokeWidth={STROKE} />
      {circles}
      <text x="60" y="55" textAnchor="middle" className="fill-[var(--text-primary)] text-lg font-bold" fontSize="18">
        {Math.round(calories)}
      </text>
      <text x="60" y="72" textAnchor="middle" className="fill-[var(--text-secondary)] text-xs" fontSize="10">
        kcal
      </text>
    </svg>
  );
}
