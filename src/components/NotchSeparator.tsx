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
  const rawId = useId().replace(/[:_]/g, '');
  const clipId = `clip-sep-${rawId}`;
  const maskId = `mask-sep-${rawId}`;
  const gradId = `grad-sep-${rawId}`;
  const blurId = `blur-sep-${rawId}`;
  const glowId = `glow-sep-${rawId}`;

  // Fluid aerodynamic curved notch path (viewBox: 0 0 1440 64)
  // Exact length calculated mathematically: 1465.81px
  const curvePath = 'M 0,2 L 580,2 Q 620,2 635,18 L 650,36 Q 665,42 690,42 L 750,42 Q 775,42 790,36 L 805,18 Q 820,2 860,2 L 1440,2';

  return (
    <div className={`relative w-full overflow-hidden select-none z-20 ${className}`}>
      
      {/* Inline styles for the silky-smooth single-line travelling laser pulse */}
      <style>{`
        @keyframes notchSmoothPulse {
          0% {
            stroke-dashoffset: 140px;
            opacity: 0;
          }
          6% {
            opacity: 1;
          }
          92% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -1466px;
            opacity: 0;
          }
        }

        .notch-laser-pulse {
          stroke-dasharray: 130px 1466px;
          animation: notchSmoothPulse 4.8s linear infinite;
        }
      `}</style>

      {/* SVG Definitions for smooth curved clip-path and glowing laser filters */}
      <svg
        className="absolute top-0 left-0 w-0 h-0 pointer-events-none"
        width="0"
        height="0"
        aria-hidden="true"
      >
        <defs>
          {/* objectBoundingBox clipPath matching the smooth curved notch */}
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d="M 0,0
                 L 0.403,0
                 Q 0.431,0 0.441,0.281
                 L 0.451,0.563
                 Q 0.462,0.656 0.479,0.656
                 L 0.521,0.656
                 Q 0.538,0.656 0.549,0.563
                 L 0.559,0.281
                 Q 0.569,0 0.597,0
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
                 L 0.403,0
                 Q 0.431,0 0.441,0.281
                 L 0.451,0.563
                 Q 0.462,0.656 0.479,0.656
                 L 0.521,0.656
                 Q 0.538,0.656 0.549,0.563
                 L 0.559,0.281
                 Q 0.569,0 0.597,0
                 L 1,0
                 L 1,1
                 L 0,1
                 Z"
              fill="white"
            />
          </mask>

          {/* Salford Signature Solar Amber to Speed Crimson Gradient */}
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF9F1C" />
            <stop offset="50%" stopColor="#FF9F1C" />
            <stop offset="85%" stopColor="#E71D36" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>

          {/* Ambient Glow Filter */}
          <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="6" />
          </filter>

          {/* Sharp Laser Core Filter */}
          <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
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
          
          {/* Clipped Container using clip-path: var(--d27fb6da) with subtle grid */}
          <div
            className="w-full h-full bg-[#06070B] border-t border-white/10"
            style={{
              clipPath: 'var(--d27fb6da)',
              WebkitClipPath: 'var(--d27fb6da)',
            }}
          >
            {/* Subtle inner technical grid lines inside the notch */}
            <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-50" />
          </div>

          {/* Smooth Continuous Aerodynamic Line across the Notch */}
          <div className="absolute inset-x-0 top-0 h-12 sm:h-16 pointer-events-none z-10">
            <svg
              viewBox="0 0 1440 64"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              {/* Static subtle guide track line */}
              <path
                d={curvePath}
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1"
              />

              {/* Ambient Glow Pulse (Wide outer aura) */}
              <path
                d={curvePath}
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth="5"
                strokeLinecap="round"
                filter={`url(#${blurId})`}
                className="notch-laser-pulse"
              />

              {/* High-Intensity Travelling Core Laser Beam */}
              <path
                d={curvePath}
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth="2"
                strokeLinecap="round"
                filter={`url(#${glowId})`}
                className="notch-laser-pulse"
              />

              {/* Needle-Sharp White Hot Center */}
              <path
                d={curvePath}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="notch-laser-pulse"
              />
            </svg>
          </div>

          {/* Center Monospace Technical Telemetry inside the Notch */}
          <div className="absolute left-1/2 bottom-1.5 sm:bottom-2.5 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 pointer-events-none z-20 max-w-[90vw]">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-slate-300 bg-black/80 px-2.5 py-0.5 rounded-full border border-white/15 backdrop-blur-md shadow-sm truncate max-w-[82vw]">
              {accentText}
            </span>
          </div>

        </div>
      </div>

    </div>
  );
}
