interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 120 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sana"
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
        <linearGradient id="logo-dot-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>

      {/* "S" */}
      <path
        d="M6.5 12.5c0-3.5 3-5.5 7-5.5 3.8 0 6.5 1.8 6.8 5h-4.2c-.3-1.2-1.3-1.8-2.7-1.8-1.5 0-2.6.7-2.6 1.9 0 1.1.9 1.6 2.8 2.1l2 .5c3.8.9 5.5 2.5 5.5 5.5 0 3.8-3.2 5.8-7.3 5.8-4.2 0-7.2-2-7.5-5.5h4.4c.3 1.5 1.5 2.2 3.2 2.2 1.7 0 2.8-.8 2.8-2 0-1.1-.8-1.7-2.7-2.1l-2.1-.5C8.2 17.2 6.5 15.5 6.5 12.5z"
        fill="url(#logo-gradient)"
      />

      {/* "a" */}
      <path
        d="M28 16.5c0-1.8-1.2-3-3-3s-3 1.2-3 3c0 1.8 1.2 3 3 3s3-1.2 3-3zm4.2 9.3h-4v-1.6c-1 1.2-2.5 2-4.5 2-3.8 0-6.8-3-6.8-7.2s3-7.2 6.8-7.2c2 0 3.5.8 4.5 2v-1.6h4v13.6z"
        fill="url(#logo-gradient)"
      />

      {/* "n" */}
      <path
        d="M35.5 25.8V12.2h4v1.8c1-1.4 2.6-2.2 4.5-2.2 3.5 0 5.5 2.3 5.5 6v8h-4.2v-7.2c0-2-1-3.2-2.8-3.2-1.9 0-3 1.3-3 3.4v7h-4z"
        fill="url(#logo-gradient)"
      />

      {/* "a" (second) */}
      <path
        d="M58 16.5c0-1.8-1.2-3-3-3s-3 1.2-3 3c0 1.8 1.2 3 3 3s3-1.2 3-3zm4.2 9.3h-4v-1.6c-1 1.2-2.5 2-4.5 2-3.8 0-6.8-3-6.8-7.2s3-7.2 6.8-7.2c2 0 3.5.8 4.5 2v-1.6h4v13.6z"
        fill="url(#logo-gradient)"
      />

      {/* Accent dot */}
      <circle cx="68" cy="10" r="2.5" fill="url(#logo-dot-gradient)" />
    </svg>
  );
}
