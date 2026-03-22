import React from 'react';

interface PhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
}

export function PhoneMockup({ children, className = '' }: PhoneMockupProps) {
  const bodyX = 0;
  const bodyY = 0;
  const bodyW = 280;
  const bodyH = 560;
  const cornerRadius = 44;

  const bezel = 8;
  const screenX = bezel;
  const screenY = bezel;
  const screenW = bodyW - bezel * 2;
  const screenH = bodyH - bezel * 2;
  const screenRadius = cornerRadius - bezel;

  const islandW = 90;
  const islandH = 24;
  const islandX = (bodyW - islandW) / 2;
  const islandY = 16;
  const islandRadius = islandH / 2;

  return (
    <svg
      viewBox={`0 0 ${bodyW} ${bodyH}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="phone-border" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4b5563" />
          <stop offset="30%" stopColor="#374151" />
          <stop offset="70%" stopColor="#1f2937" />
          <stop offset="100%" stopColor="#374151" />
        </linearGradient>

        <linearGradient id="phone-edge" x1="0" y1="0" x2="0" y2={bodyH}>
          <stop offset="0%" stopColor="#6b7280" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#9ca3af" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#6b7280" stopOpacity="0.3" />
        </linearGradient>

        <clipPath id="screen-clip">
          <rect
            x={screenX}
            y={screenY}
            width={screenW}
            height={screenH}
            rx={screenRadius}
          />
        </clipPath>
      </defs>

      {/* Outer glow */}
      <rect
        x={bodyX - 1}
        y={bodyY - 1}
        width={bodyW + 2}
        height={bodyH + 2}
        rx={cornerRadius + 1}
        fill="none"
        stroke="#6366f1"
        strokeWidth="0.5"
        opacity="0.15"
      />

      {/* Phone body */}
      <rect
        x={bodyX}
        y={bodyY}
        width={bodyW}
        height={bodyH}
        rx={cornerRadius}
        fill="#111827"
        stroke="url(#phone-border)"
        strokeWidth="2"
      />

      {/* Edge highlight (left) */}
      <rect
        x={bodyX}
        y={bodyY + 60}
        width="1.5"
        height={bodyH - 120}
        rx="0.75"
        fill="url(#phone-edge)"
      />

      {/* Edge highlight (right) */}
      <rect
        x={bodyX + bodyW - 1.5}
        y={bodyY + 60}
        width="1.5"
        height={bodyH - 120}
        rx="0.75"
        fill="url(#phone-edge)"
      />

      {/* Side button (right — power) */}
      <rect
        x={bodyX + bodyW - 1}
        y={110}
        width="2.5"
        height="40"
        rx="1"
        fill="#374151"
      />

      {/* Side buttons (left — volume) */}
      <rect x={bodyX - 1.5} y={120} width="2.5" height="24" rx="1" fill="#374151" />
      <rect x={bodyX - 1.5} y={152} width="2.5" height="24" rx="1" fill="#374151" />

      {/* Screen background */}
      <rect
        x={screenX}
        y={screenY}
        width={screenW}
        height={screenH}
        rx={screenRadius}
        fill="#030712"
      />

      {/* Screen content via foreignObject */}
      <foreignObject
        x={screenX}
        y={screenY}
        width={screenW}
        height={screenH}
        clipPath="url(#screen-clip)"
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            borderRadius: `${screenRadius}px`,
            background: '#030712',
          }}
        >
          {children}
        </div>
      </foreignObject>

      {/* Dynamic Island */}
      <rect
        x={islandX}
        y={islandY}
        width={islandW}
        height={islandH}
        rx={islandRadius}
        fill="#000000"
      />

      {/* Camera dot inside Dynamic Island */}
      <circle
        cx={islandX + islandW - 20}
        cy={islandY + islandH / 2}
        r="4"
        fill="#0a0a0a"
        stroke="#1a1a2e"
        strokeWidth="1"
      />

      {/* Bottom bar indicator */}
      <rect
        x={(bodyW - 100) / 2}
        y={bodyH - 18}
        width={100}
        height={4}
        rx={2}
        fill="#374151"
        opacity="0.6"
      />
    </svg>
  );
}
