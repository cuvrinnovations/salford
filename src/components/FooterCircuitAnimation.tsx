'use client';

import { useId } from 'react';

export default function FooterCircuitAnimation() {
  const rawId = useId().replace(/[:_]/g, '');
  const filterBlurId = `v-filter-blur-${rawId}`;
  const filterGlowId = `v-filter-glow-${rawId}`;
  const gradAmberCrimson = `v-grad-ac-${rawId}`;
  const gradCyanMint = `v-grad-cm-${rawId}`;

  // Exact path definitions from Terminal Industries
  const path1 = 'M 576,0 L 576,115.6 A 50,50 0 0 1 526,165.6 L 410,165.6 L 194,165.6 A 50,50 0 0 0 144,215.6 L 144,532.2 A 24.32,24.32 0 0 1 99.99,546.47 L 0,408.48';
  const path2 = 'M 864,0 L 864,203.92 A 50,50 0 0 0 914,253.92 L 1246,253.92 A 50,50 0 0 1 1296,303.92 L 1296,446.8 A 50,50 0 0 0 1346,496.8 L 1440,496.8';
  const path3 = 'M 1440,883.2 L 1309.12,732.69 A 43.9,43.9 0 0 0 1276,717.6 L 986,717.6 A 50,50 0 0 0 936,767.6 L 936,1104';
  const path4 = 'M 0,717.6 L 312,717.6 A 60.22,60.22 0 0 1 360.29,813.81 L 144,1104';

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden z-0 opacity-80">
      
      {/* Inline styles for the 4 circuit travelling sparks */}
      <style>{`
        @keyframes circuitPulse1 {
          0% {
            stroke-dashoffset: 120px;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -1153px;
            opacity: 0;
          }
        }

        @keyframes circuitPulse2 {
          0% {
            stroke-dashoffset: 100px;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -1009px;
            opacity: 0;
          }
        }

        @keyframes circuitPulse3 {
          0% {
            stroke-dashoffset: 95px;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -942px;
            opacity: 0;
          }
        }

        @keyframes circuitPulse4 {
          0% {
            stroke-dashoffset: 90px;
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -808px;
            opacity: 0;
          }
        }

        .circuit-line-1 {
          stroke-dasharray: 100px 1153px;
          animation: circuitPulse1 7s linear infinite;
        }
        .circuit-line-2 {
          stroke-dasharray: 90px 1009px;
          animation: circuitPulse2 6.2s linear infinite 1.8s;
        }
        .circuit-line-3 {
          stroke-dasharray: 85px 942px;
          animation: circuitPulse3 6.8s linear infinite 3.2s;
        }
        .circuit-line-4 {
          stroke-dasharray: 80px 808px;
          animation: circuitPulse4 5.6s linear infinite 0.9s;
        }
      `}</style>

      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 1104"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          {/* Terminal Industries 17px Gaussian Blur Filter for ambient glow pods */}
          <filter id={filterBlurId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="17" />
          </filter>

          {/* Laser Glow Filter for sharp traveling spark */}
          <filter id={filterGlowId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Salford Signature Brand Gradients */}
          <linearGradient id={gradAmberCrimson} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF9F1C" />
            <stop offset="100%" stopColor="#E71D36" />
          </linearGradient>

          <linearGradient id={gradCyanMint} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>

        {/* ======================================================== */}
        {/* CIRCUIT 1: Top Center to Left (Length: 1152.86px)       */}
        {/* ======================================================== */}
        <g>
          {/* Static Base Highway Guide Track */}
          <path
            d={path1}
            stroke="#FFFFFF"
            fill="none"
            strokeOpacity="0.10"
            strokeWidth="1"
          />

          {/* Glowing Laser Trail (Wider Glow) */}
          <path
            d={path1}
            fill="none"
            stroke={`url(#${gradAmberCrimson})`}
            strokeWidth="4"
            strokeLinecap="round"
            filter={`url(#${filterBlurId})`}
            className="circuit-line-1"
          />

          {/* Sharp High-Intensity Core Laser Pulse */}
          <path
            d={path1}
            fill="none"
            stroke="#FF9F1C"
            strokeWidth="2"
            strokeLinecap="round"
            filter={`url(#${filterGlowId})`}
            className="circuit-line-1"
          />

          {/* Hot White Needle Tip */}
          <path
            d={path1}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="circuit-line-1"
          />
        </g>

        {/* ======================================================== */}
        {/* CIRCUIT 2: Top Right to Right Edge (Length: 1008.45px)  */}
        {/* ======================================================== */}
        <g>
          {/* Static Base Highway Guide Track */}
          <path
            d={path2}
            stroke="#FFFFFF"
            fill="none"
            strokeOpacity="0.10"
            strokeWidth="1"
          />

          {/* Glowing Laser Trail (Wider Glow) */}
          <path
            d={path2}
            fill="none"
            stroke="#E71D36"
            strokeWidth="4"
            strokeLinecap="round"
            filter={`url(#${filterBlurId})`}
            className="circuit-line-2"
          />

          {/* Sharp High-Intensity Core Laser Pulse */}
          <path
            d={path2}
            fill="none"
            stroke={`url(#${gradAmberCrimson})`}
            strokeWidth="2"
            strokeLinecap="round"
            filter={`url(#${filterGlowId})`}
            className="circuit-line-2"
          />

          {/* Hot White Needle Tip */}
          <path
            d={path2}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="circuit-line-2"
          />
        </g>

        {/* ======================================================== */}
        {/* CIRCUIT 3: Right Ingress to Bottom (Length: 941.94px)    */}
        {/* ======================================================== */}
        <g>
          {/* Static Base Highway Guide Track */}
          <path
            d={path3}
            stroke="#FFFFFF"
            fill="none"
            strokeOpacity="0.10"
            strokeWidth="1"
          />

          {/* Glowing Laser Trail (Wider Glow) */}
          <path
            d={path3}
            fill="none"
            stroke={`url(#${gradCyanMint})`}
            strokeWidth="4"
            strokeLinecap="round"
            filter={`url(#${filterBlurId})`}
            className="circuit-line-3"
          />

          {/* Sharp High-Intensity Core Laser Pulse */}
          <path
            d={path3}
            fill="none"
            stroke="#00E5FF"
            strokeWidth="2"
            strokeLinecap="round"
            filter={`url(#${filterGlowId})`}
            className="circuit-line-3"
          />

          {/* Hot White Needle Tip */}
          <path
            d={path3}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="circuit-line-3"
          />
        </g>

        {/* ======================================================== */}
        {/* CIRCUIT 4: Left Ingress to Bottom (Length: 807.11px)     */}
        {/* ======================================================== */}
        <g>
          {/* Static Base Highway Guide Track */}
          <path
            d={path4}
            stroke="#FFFFFF"
            fill="none"
            strokeOpacity="0.10"
            strokeWidth="1"
          />

          {/* Glowing Laser Trail (Wider Glow) */}
          <path
            d={path4}
            fill="none"
            stroke={`url(#${gradAmberCrimson})`}
            strokeWidth="4"
            strokeLinecap="round"
            filter={`url(#${filterBlurId})`}
            className="circuit-line-4"
          />

          {/* Sharp High-Intensity Core Laser Pulse */}
          <path
            d={path4}
            fill="none"
            stroke="#FF9F1C"
            strokeWidth="2"
            strokeLinecap="round"
            filter={`url(#${filterGlowId})`}
            className="circuit-line-4"
          />

          {/* Hot White Needle Tip */}
          <path
            d={path4}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            className="circuit-line-4"
          />
        </g>

      </svg>
    </div>
  );
}
