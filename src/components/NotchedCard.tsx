'use client';

import { useId, ReactNode } from 'react';

interface NotchedCardProps {
  children: ReactNode;
  className?: string;
  showLineAnimation?: boolean;
  glowColor?: 'amber' | 'emerald' | 'cyan';
  minHeight?: string;
  asButton?: boolean;
  onClick?: () => void;
  variant?: 'gradient' | 'dark';
}

export default function NotchedCard({
  children,
  className = '',
  showLineAnimation = true,
  glowColor = 'amber',
  minHeight = 'auto',
  asButton = false,
  onClick,
  variant = 'gradient',
}: NotchedCardProps) {
  const rawId = useId().replace(/[:_]/g, '');
  const clipId = `clip-nc-${rawId}`;
  const laserId = `laser-nc-${rawId}`;

  // Glow gradients based on Salford brand colors
  const glowStyles = {
    amber: 'radial-gradient(circle at 85% 15%, rgba(255, 159, 28, 0.20) 0%, rgba(231, 29, 54, 0.10) 35%, transparent 70%)',
    emerald: 'radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.20) 0%, rgba(0, 229, 255, 0.10) 35%, transparent 70%)',
    cyan: 'radial-gradient(circle at 85% 15%, rgba(0, 229, 255, 0.20) 0%, rgba(255, 159, 28, 0.10) 35%, transparent 70%)',
  }[glowColor];

  const strokeColor = variant === 'gradient'
    ? '#FFFFFF'
    : {
        amber: '#FF9F1C',
        emerald: '#10B981',
        cyan: '#00E5FF',
      }[glowColor];

  const Comp = asButton ? 'button' : 'div';

  return (
    <div className={`relative w-full ${className}`}>
      
      {/* SVG ClipPath Definition matching Terminal Industries notch silhouette with equalized, widened notches */}
      <svg className="absolute w-0 h-0 pointer-events-none" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {/*
              Equalized & Widened Notches:
              - Top and Left notches share identical cut depth (0.035)
              - Top and Left notches share identical widened span (0.32) and flat floor (0.18)
            */}
            <path
              d="M 0.02,0
                 L 0.44,0
                 Q 0.46,0 0.47,0.018
                 L 0.48,0.035
                 Q 0.49,0.035 0.51,0.035
                 L 0.69,0.035
                 Q 0.71,0.035 0.72,0.018
                 L 0.73,0.01
                 Q 0.74,0 0.76,0
                 L 0.98,0
                 Q 1,0 1,0.02
                 L 1,0.98
                 Q 1,1 0.98,1
                 L 0.02,1
                 Q 0,1 0,0.98
                 L 0,0.66
                 Q 0,0.64 0.018,0.63
                 L 0.035,0.62
                 Q 0.035,0.61 0.035,0.59
                 L 0.035,0.41
                 Q 0.035,0.39 0.018,0.38
                 L 0.01,0.37
                 Q 0,0.36 0,0.34
                 L 0,0.02
                 Q 0,0 0.02,0
                 Z"
            />
          </clipPath>

          <filter id={laserId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Main Notched Container */}
      <Comp
        onClick={onClick}
        className="relative w-full text-left text-white shadow-2xl transition-all duration-300 block select-none overflow-hidden"
        style={{
          '--d27fb6da': `url(#${clipId})`,
          clipPath: 'var(--d27fb6da)',
          WebkitClipPath: 'var(--d27fb6da)',
          background: variant === 'gradient'
            ? 'linear-gradient(135deg, #FF9F1C 0%, #E71D36 100%)'
            : '#0D101A',
          backgroundImage: variant === 'gradient' ? undefined : glowStyles,
          minHeight,
        } as React.CSSProperties}
      >
        {children}

        {/* Optional Embedded Traveling Laser Line Animation */}
        {showLineAnimation && (
          <div className="absolute inset-x-0 bottom-0 pointer-events-none z-10 px-6 pb-2">
            <svg className="w-full h-2.5 overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 10">
              <line
                x1="0"
                y1="5"
                x2="600"
                y2="5"
                stroke={variant === 'gradient' ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.12)'}
                strokeWidth="1"
              />
              <line
                x1="0"
                y1="5"
                x2="600"
                y2="5"
                stroke={strokeColor}
                strokeWidth="2"
                strokeDasharray="100 500"
                filter={`url(#${laserId})`}
                className="animate-[dash-route_3s_linear_infinite]"
              />
              <circle cx="300" cy="5" r="2.5" fill="#FFFFFF" filter={`url(#${laserId})`} />
            </svg>
          </div>
        )}
      </Comp>

    </div>
  );
}
