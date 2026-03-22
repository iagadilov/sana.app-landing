interface FoodIconProps {
  className?: string;
}

export function MantyIcon({ className = '' }: FoodIconProps) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="manty-grad" x1="12" y1="12" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde68a" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id="manty-shadow" x1="12" y1="36" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#92400e" stopOpacity="0.4" />
          <stop offset="1" stopColor="#92400e" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="24" cy="40" rx="14" ry="3" fill="url(#manty-shadow)" />
      {/* Dumpling body */}
      <ellipse cx="24" cy="30" rx="14" ry="9" fill="url(#manty-grad)" />
      {/* Top dome */}
      <path
        d="M14 28C14 20 20 14 24 14C28 14 34 20 34 28"
        fill="#fcd34d"
      />
      {/* Pleats */}
      <path d="M18 26c2-6 4-10 6-10" stroke="#b45309" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M24 16c2 0 6 5 8 10" stroke="#b45309" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M21 25c1-4 2-7 3-8" stroke="#b45309" strokeWidth="1" strokeLinecap="round" opacity="0.35" />
      <path d="M27 25c-1-4-2-7-3-8" stroke="#b45309" strokeWidth="1" strokeLinecap="round" opacity="0.35" />
      {/* Top pinch */}
      <ellipse cx="24" cy="15" rx="2.5" ry="1.5" fill="#f59e0b" />
      {/* Steam */}
      <path d="M20 11c0-2 1-3 0-5" stroke="#9ca3af" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      <path d="M24 10c0-2 1-3 0-5" stroke="#9ca3af" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
      <path d="M28 11c0-2 1-3 0-5" stroke="#9ca3af" strokeWidth="0.8" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function SamsaIcon({ className = '' }: FoodIconProps) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="samsa-grad" x1="14" y1="8" x2="34" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde68a" />
          <stop offset="0.5" stopColor="#d97706" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="samsa-shadow" x1="14" y1="38" x2="34" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#78350f" stopOpacity="0.4" />
          <stop offset="1" stopColor="#78350f" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="24" cy="41" rx="12" ry="2.5" fill="url(#samsa-shadow)" />
      {/* Triangular pastry */}
      <path
        d="M24 8L38 38H10L24 8Z"
        fill="url(#samsa-grad)"
        stroke="#92400e"
        strokeWidth="0.5"
      />
      {/* Baked golden crust texture */}
      <path d="M24 14L30 30H18L24 14Z" fill="#f59e0b" opacity="0.3" />
      {/* Sesame seeds */}
      <ellipse cx="22" cy="22" rx="1" ry="0.6" fill="#fef3c7" opacity="0.7" transform="rotate(-20 22 22)" />
      <ellipse cx="26" cy="26" rx="1" ry="0.6" fill="#fef3c7" opacity="0.7" transform="rotate(15 26 26)" />
      <ellipse cx="24" cy="30" rx="1" ry="0.6" fill="#fef3c7" opacity="0.7" transform="rotate(-10 24 30)" />
      <ellipse cx="20" cy="28" rx="1" ry="0.6" fill="#fef3c7" opacity="0.6" transform="rotate(25 20 28)" />
      <ellipse cx="28" cy="32" rx="1" ry="0.6" fill="#fef3c7" opacity="0.6" transform="rotate(-5 28 32)" />
    </svg>
  );
}

export function AppleIcon({ className = '' }: FoodIconProps) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="apple-grad" x1="12" y1="12" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ef4444" />
          <stop offset="0.5" stopColor="#dc2626" />
          <stop offset="1" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id="apple-highlight" x1="16" y1="16" x2="22" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Apple body */}
      <path
        d="M24 42c-8 0-14-7-14-16 0-7 4-12 8-12 2 0 3.5 1 5 1.5V14c1.5-.5 3-1.5 5-1.5 4 0 8 5 8 12 0 9-6 16-12 17.5z"
        fill="url(#apple-grad)"
      />
      {/* Highlight */}
      <path
        d="M16 20c1-4 3-6 5-6 1 0 2 .5 3 1-2 0-5 2-6 7-0.5 2-0.5 4 0 6l-1-2c-0.5-2-1.5-4-1-6z"
        fill="url(#apple-highlight)"
      />
      {/* Stem */}
      <path
        d="M24 14c0-4 1-7 3-9"
        stroke="#78350f"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Leaf */}
      <path
        d="M26 8c3-1 6 0 7 2-2 1-5 1-7-2z"
        fill="#16a34a"
      />
      <path
        d="M26 8c3-1 6 0 7 2"
        stroke="#15803d"
        strokeWidth="0.5"
        fill="none"
      />
      {/* Bottom indent */}
      <path
        d="M21 41c1.5-1 3-1 5 0"
        stroke="#7f1d1d"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function CupIcon({ className = '' }: FoodIconProps) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="cup-grad" x1="10" y1="14" x2="34" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f5f5f4" />
          <stop offset="1" stopColor="#d6d3d1" />
        </linearGradient>
        <linearGradient id="tea-grad" x1="14" y1="18" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#92400e" />
          <stop offset="1" stopColor="#78350f" />
        </linearGradient>
      </defs>
      {/* Saucer */}
      <ellipse cx="22" cy="42" rx="16" ry="3" fill="#a8a29e" />
      <ellipse cx="22" cy="41" rx="16" ry="3" fill="#d6d3d1" />
      {/* Cup body */}
      <path
        d="M10 16h24l-3 22H13L10 16z"
        fill="url(#cup-grad)"
      />
      {/* Tea surface */}
      <ellipse cx="22" cy="18" rx="11" ry="3" fill="url(#tea-grad)" />
      {/* Cup rim */}
      <ellipse cx="22" cy="16" rx="12" ry="3.5" fill="none" stroke="#a8a29e" strokeWidth="1.5" />
      <ellipse cx="22" cy="16" rx="12" ry="3.5" fill="#e7e5e4" />
      <ellipse cx="22" cy="16" rx="10.5" ry="2.5" fill="url(#tea-grad)" />
      {/* Handle */}
      <path
        d="M34 20c4 0 7 2 7 6s-3 6-7 6"
        stroke="#a8a29e"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Steam */}
      <path d="M17 10c0-3 1.5-3 0-6" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <path d="M22 8c0-3 1.5-3 0-6" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <path d="M27 10c0-3 1.5-3 0-6" stroke="#9ca3af" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

export function BaursackIcon({ className = '' }: FoodIconProps) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient id="baursack-grad" cx="40%" cy="35%" r="60%">
          <stop stopColor="#fde68a" />
          <stop offset="0.6" stopColor="#d97706" />
          <stop offset="1" stopColor="#92400e" />
        </radialGradient>
        <radialGradient id="baursack-highlight" cx="35%" cy="30%" r="30%">
          <stop stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="baursack-shadow" x1="14" y1="38" x2="34" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#78350f" stopOpacity="0.3" />
          <stop offset="1" stopColor="#78350f" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="24" cy="42" rx="12" ry="3" fill="url(#baursack-shadow)" />
      {/* Dough ball — slightly irregular circle for natural look */}
      <ellipse cx="24" cy="26" rx="14" ry="13" fill="url(#baursack-grad)" />
      {/* Highlight */}
      <ellipse cx="20" cy="22" rx="7" ry="6" fill="url(#baursack-highlight)" />
      {/* Surface texture — subtle fry marks */}
      <path
        d="M16 24c2 1 4 0 6 1"
        stroke="#92400e"
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M22 28c2 0.5 4 0 5 0.5"
        stroke="#92400e"
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.25"
      />
      {/* Golden sheen edge */}
      <path
        d="M12 30c-1-3-2-8 0-12"
        stroke="#fef3c7"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.3"
      />
    </svg>
  );
}
