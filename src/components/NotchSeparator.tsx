'use client';

import { useId } from 'react';

interface NotchSeparatorProps {
  className?: string;
  variant?: 'top' | 'bottom';
  accentText?: string;
}

export default function NotchSeparator({
  className = '',
  variant = 'top',
  accentText = 'NH 66 CORRIDOR SPARK',
}: NotchSeparatorProps) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `clip-v-${rawId}`;
  const maskId = `mask-v-${rawId}`;
  const gradId = `grad-v-${rawId}`;
  const glowGradId = `glow-grad-v-${rawId}`;

  return (
    <div className={`relative w-full overflow-hidden select-none z-20 ${className}`}>
      
      {/* SVG Definitions for clip-path: var(--d27fb6da) */}
      <svg
        className="absolute top-0 left-0 w-0 h-0 pointer-events-none"
        width="0"
        height="0"
        aria-hidden="true"
      >
        <defs>
          {/* objectBoundingBox clipPath for clip-path: var(--d27fb6da) */}
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d="M 0,0 
                 L 0.40,0 
                 L 0.44,0.65 
                 L 0.56,0.65 
                 L 0.60,0 
                 L 1,0 
                 L 1,1 
                 L 0,1 
                 Z"
            />
          </clipPath>

          {/* Fallback mask */}
          <mask id={maskId} maskContentUnits="objectBoundingBox">
            <rect width="1" height="1" fill="white" />
            <path
              d="M 0,0 
                 L 0.40,0 
                 L 0.44,0.65 
                 L 0.56,0.65 
                 L 0.60,0 
                 L 1,0 
                 L 1,1 
                 L 0,1 
                 Z"
              fill="white"
            />
          </mask>

          {/* Salford Signature Gradient for the Line */}
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.2" />
            <stop offset="40%" stopColor="#FF9F1C" stopOpacity="1" />
            <stop offset="60%" stopColor="#E71D36" stopOpacity="1" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.2" />
          </linearGradient>

          {/* Glowing Pulse Laser Gradient */}
          <linearGradient id={glowGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF9F1C" stopOpacity="1" />
            <stop offset="100%" stopColor="#E71D36" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* The Notch Element using clip-path: var(--d27fb6da) */}
      <div
        className="notch-separator__wrapper w-full relative"
        style={
          {
            '--d27fb6da': `url(#${clipId})`,
            '--b18bdda2': `url(#${maskId})`,
          } as React.CSSProperties
        }
      >
        <div className="notch-section__wrapper relative w-full h-12 sm:h-16">
          
          {/* Clipped Container using clip-path: var(--d27fb6da) */}
          <div
            className="w-full h-full bg-[#06070B] border-t border-white/10"
            style={{
              clipPath: 'var(--d27fb6da)',
              WebkitClipPath: 'var(--d27fb6da)',
            }}
          >
            {/* Subtle inner grid lines inside the notch */}
            <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-50" />
          </div>

          {/* Dynamic Animated Line Contour across the Notch */}
          <div className="absolute inset-x-0 top-0 h-12 sm:h-16 pointer-events-none z-10">
            <svg
              viewBox="0 0 1000 48"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              {/* Static subtle track line */}
              <path
                d="M 0,1 L 400,1 L 440,32 L 560,32 L 600,1 L 1000,1"
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1.2"
              />

              {/* Animated Continuous Travelling Line Animation */}
              <path
                d="M 0,1 L 400,1 L 440,32 L 560,32 L 600,1 L 1000,1"
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth="2"
                strokeDasharray="180 820"
                className="animate-[notch-dash_4s_linear_infinite]"
              />

              {/* High-Intensity Traveling Laser Pulse Head */}
              <path
                d="M 0,1 L 400,1 L 440,32 L 560,32 L 600,1 L 1000,1"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="40 960"
                strokeLinecap="round"
                filter="drop-shadow(0 0 8px #FF9F1C)"
                className="animate-[notch-dash_4s_linear_infinite]"
              />
            </svg>
          </div>

          {/* Center Monospace Technical Telemetry inside the Notch */}
          <div className="absolute left-1/2 bottom-1.5 sm:bottom-2.5 -translate-x-1/2 flex items-center gap-2 pointer-events-none z-20">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-slate-400 bg-black/70 px-2 py-0.5 rounded-full border border-white/10 backdrop-blur-md">
              {accentText}
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}
