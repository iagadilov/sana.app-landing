interface IconProps {
  className?: string;
  size?: number;
}

export function PlateIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Plate rim */}
      <ellipse cx="12" cy="14" rx="10" ry="5" />
      {/* Plate inner */}
      <ellipse cx="12" cy="13.5" rx="7" ry="3.2" />
      {/* Steam lines */}
      <path d="M9 8c0-1.5.8-2 0-3.5" />
      <path d="M12 7c0-1.5.8-2 0-3.5" />
      <path d="M15 8c0-1.5.8-2 0-3.5" />
    </svg>
  );
}

export function CameraIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Camera body */}
      <rect x="2" y="6" width="20" height="14" rx="3" />
      {/* Lens */}
      <circle cx="12" cy="13" r="4" />
      {/* Inner lens */}
      <circle cx="12" cy="13" r="1.5" />
      {/* Flash */}
      <path d="M7 6V4.5a1 1 0 011-1h8a1 1 0 011 1V6" />
      {/* Flash dot */}
      <circle cx="17.5" cy="9" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DiaryIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Book cover */}
      <rect x="4" y="2" width="16" height="20" rx="2" />
      {/* Spine */}
      <path d="M4 2h2v20H4" />
      {/* Lines */}
      <line x1="9" y1="7" x2="17" y2="7" />
      <line x1="9" y1="11" x2="17" y2="11" />
      <line x1="9" y1="15" x2="14" y2="15" />
      {/* Bookmark ribbon */}
      <path d="M14 2v5l1.5-1.5L17 7V2" />
    </svg>
  );
}

export function TargetIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Outer ring */}
      <circle cx="12" cy="12" r="10" />
      {/* Middle ring */}
      <circle cx="12" cy="12" r="6" />
      {/* Inner ring */}
      <circle cx="12" cy="12" r="2.5" />
      {/* Crosshair lines */}
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
    </svg>
  );
}

export function LightbulbIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Bulb */}
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path
        d="M9 18c0-2-1.5-3-2.5-4.5A6 6 0 0112 3a6 6 0 015.5 10.5C16.5 15 15 16 15 18"
      />
      {/* Filament lines */}
      <path d="M10 14.5c.5-.8 1.2-1 2-1s1.5.2 2 1" />
    </svg>
  );
}

export function BarcodeIcon({ className = '', size = 24 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Barcode lines — varying widths via strokeWidth */}
      <line x1="3" y1="4" x2="3" y2="18" strokeWidth="2" />
      <line x1="6" y1="4" x2="6" y2="18" strokeWidth="1" />
      <line x1="8" y1="4" x2="8" y2="18" strokeWidth="1.5" />
      <line x1="10.5" y1="4" x2="10.5" y2="18" strokeWidth="2" />
      <line x1="13" y1="4" x2="13" y2="18" strokeWidth="1" />
      <line x1="15" y1="4" x2="15" y2="18" strokeWidth="1.5" />
      <line x1="17.5" y1="4" x2="17.5" y2="18" strokeWidth="1" />
      <line x1="19.5" y1="4" x2="19.5" y2="18" strokeWidth="2" />
      <line x1="21" y1="4" x2="21" y2="18" strokeWidth="1" />
      {/* Scan line */}
      <line x1="1" y1="20" x2="23" y2="20" strokeWidth="0.75" strokeDasharray="2 1" />
    </svg>
  );
}
