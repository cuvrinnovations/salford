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
}

export default function NotchedCard({
  children,
  className = '',
  showLineAnimation = true,
  glowColor = 'amber',
  minHeight = 'auto',
  asButton = false,
  onClick,
}: NotchedCardProps) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `clip-nc-${rawId}`;
  const laserId = `laser-nc-${rawId}`;

  // Glow gradients based on Salford brand colors
  const glowStyles = {
    amber: 'radial-gradient(circle at 85% 15%, rgba(255, 159, 28, 0.22) 0%, rgba(231, 29, 54, 0.12) 35%, transparent 70%)',
    emerald: 'radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22) 0%, rgba(0, 229, 255, 0.12) 35%, transparent 70%)',
    cyan: 'radial-gradient(circle at 85% 15%, rgba(0, 229, 255, 0.22) 0%, rgba(255, 159, 28, 0.12) 35%, transparent 70%)',
  }[glowColor];

  const strokeColor = {
    amber: '#FF9F1C',
    emerald: '#10B981',
    cyan: '#00E5FF',
  }[glowColor];

  const Comp = asButton ? 'button' : 'div';

  return (
    <div className={`relative w-full ${className}`}>
      
      {/* SVG ClipPath Definition matching Terminal Industries notch silhouette */}
      <svg className="absolute w-0 h-0 pointer-events-none" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d="M 0.025,0
                 L 0.50,0
                 Q 0.52,0 0.53,0.025
                 L 0.54,0.045
                 Q 0.55,0.065 0.57,0.065
                 L 0.72,0.065
                 Q 0.74,0.065 0.75,0.045
                 L 0.76,0.025
                 Q 0.77,0 0.79,0
                 L 0.975,0
                 Q 1,0 1,0.025
                 L 1,0.975
                 Q 1,1 0.975,1
                 L 0.025,1
                 Q 0,1 0,0.975
                 L 0,0.62
                 Q 0,0.60 0.015,0.59
                 L 0.025,0.58
                 Q 0.035,0.57 0.035,0.55
                 L 0.035,0.46
                 Q 0.035,0.44 0.025,0.43
                 L 0.015,0.42
                 Q 0,0.41 0,0.39
                 L 0,0.025
                 Q 0,0 0.025,0
                 Z"
            />
          </clipPath>

          <filter id={laserId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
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
          backgroundColor: '#052424', // Terminal Industries signature deep dark green/teal
          backgroundImage: glowStyles,
          minHeight,
        } as React.CSSProperties}
      >
        {children}

        {/* Optional Embedded Traveling Laser Line Animation */}
        {showLineAnimation && (
          <div className="absolute inset-x-0 bottom-0 pointer-events-none z-10 px-6 pb-2">
            <svg className="w-full h-3 overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 12">
              <line x1="0" y1="6" x2="600" y2="6" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
              <line
                x1="0"
                y1="6"
                x2="600"
                y2="6"
                stroke={strokeColor}
                strokeWidth="2"
                strokeDasharray="100 500"
                filter={`url(#${laserId})`}
                className="animate-[dash-route_3s_linear_infinite]"
              />
              <circle cx="300" cy="6" r="3" fill="#FFFFFF" filter={`url(#${laserId})`} />
            </svg>
          </div>
        )}
      </Comp>

    </div>
  );
}
