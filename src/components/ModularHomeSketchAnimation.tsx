'use client';

import { useState } from 'react';
import { Home, Layers, Clock, ShieldCheck, Sparkles } from 'lucide-react';

export default function ModularHomeSketchAnimation() {
  const [activeLayer, setActiveLayer] = useState<'all' | 'structure' | 'interior'>('all');

  return (
    <div className="relative w-full aspect-[4/3] max-w-2xl mx-auto flex items-center justify-center select-none">
      
      {/* Inline styles for subtle blueprint scanning */}
      <style>{`
        @keyframes podScan {
          0% { transform: translateX(60px); opacity: 0; }
          15% { opacity: 0.7; }
          85% { opacity: 0.7; }
          100% { transform: translateX(720px); opacity: 0; }
        }

        @keyframes assemblePulse {
          0%, 100% { opacity: 0.9; }
          50% { opacity: 0.4; }
        }

        .anim-pod-scan {
          animation: podScan 5s ease-in-out infinite;
        }

        .anim-assemble {
          animation: assemblePulse 2.5s ease-in-out infinite;
        }
      `}</style>

      {/* SVG Canvas for Isometric Modular Pod Architecture */}
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full overflow-visible drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
      >
        <defs>
          <linearGradient id="podBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Concrete Foundation Plinth */}
        <polygon
          points="160,320 620,440 680,380 220,260"
          fill="#080808"
          stroke="#262626"
          strokeWidth="1.2"
        />

        {/* ======================================================== */}
        {/* MODULAR POD CHASSIS & STEEL FRAME (Isometric Perspective) */}
        {/* ======================================================== */}
        
        {/* Floor Base Structure */}
        <polygon
          points="200,300 580,400 640,350 260,250"
          fill="#0C0C0C"
          stroke="#444444"
          strokeWidth="1.2"
        />

        {/* Front Panoramic Glass Facade */}
        <polygon
          points="200,300 580,400 580,240 200,140"
          fill="#080808"
          fillOpacity="0.8"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />

        {/* Aerodynamic Rounded Corner Left Curve */}
        <path
          d="M 200,300 Q 185,290 190,260 L 190,160 Q 195,135 210,138"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />

        {/* Aerodynamic Rounded Corner Right Curve */}
        <path
          d="M 580,400 Q 600,395 600,370 L 600,210 Q 595,190 575,195"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />

        {/* Side Wall Panel (Solid Insulated Steel) */}
        <polygon
          points="580,400 640,350 640,190 580,240"
          fill="#101010"
          stroke="#555555"
          strokeWidth="1.2"
        />

        {/* Side Entrance Door Outline */}
        <polygon
          points="600,375 625,355 625,230 600,250"
          fill="#070707"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeDasharray="3 2"
        />

        {/* Roof Cap Structure */}
        <polygon
          points="190,135 570,235 630,185 250,85"
          fill="#141414"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />

        {/* Vertical Structural Steel Ribs */}
        <line x1="280" y1="322" x2="280" y2="162" stroke="#444444" strokeWidth="1" />
        <line x1="380" y1="348" x2="380" y2="188" stroke="#444444" strokeWidth="1.4" />
        <line x1="480" y1="374" x2="480" y2="214" stroke="#444444" strokeWidth="1" />

        {/* Interior Blueprint Layout: Bed, Desk, Partition */}
        <g stroke="#333333" strokeWidth="0.8">
          {/* Platform Bed Outline */}
          <polygon points="440,330 550,360 550,320 440,290" fill="#0E0E0E" />
          {/* Headboard Wall Panel */}
          <line x1="550" y1="360" x2="550" y2="260" />
          <line x1="440" y1="330" x2="440" y2="230" />
          
          {/* Workstation Desk & Chair Line */}
          <polygon points="260,285 340,305 340,295 260,275" fill="#0E0E0E" />
          <line x1="260" y1="285" x2="260" y2="305" />
          <line x1="340" y1="305" x2="340" y2="325" />
        </g>

        {/* Discrete Illuminated Brand Mark on Pod Facade */}
        <text
          x="480"
          y="235"
          fill="#FFFFFF"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="bold"
          letterSpacing="1"
        >
          SALFORD // MODULAR
        </text>

        {/* Laser Scanning Beam */}
        <line
          x1="0"
          y1="50"
          x2="0"
          y2="450"
          stroke="url(#podBeamGrad)"
          strokeWidth="2"
          className="anim-pod-scan pointer-events-none"
        />

        {/* Technical Dimension Callouts */}
        <g stroke="#555555" strokeWidth="0.8">
          <line x1="180" y1="335" x2="560" y2="435" />
          <line x1="175" y1="330" x2="185" y2="340" />
          <line x1="555" y1="430" x2="565" y2="440" />
        </g>
        <text
          x="320"
          y="405"
          fill="#888888"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="1"
        >
          LENGTH // 10.5 METERS [420 SQ. FT]
        </text>

        {/* Interactive Hotspot Node: Steel Frame */}
        <g transform="translate(380, 188)">
          <circle cx="0" cy="0" r="10" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
          <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
          <circle cx="0" cy="0" r="6" fill="none" stroke="#FFFFFF" strokeWidth="1" className="animate-ping" />
        </g>

        {/* Blueprint Framing Crosshairs */}
        <g stroke="#333333" strokeWidth="1" fill="none">
          <path d="M 20,40 L 20,20 L 40,20" />
          <path d="M 760,20 L 780,20 L 780,40" />
          <path d="M 20,440 L 20,460 L 40,460" />
          <path d="M 780,440 L 780,460 L 760,460" />
        </g>
      </svg>

      {/* Floating Translucent HUD Telemetry Badges */}
      
      {/* Badge 1: Delivery Time (Top Left) */}
      <div className="absolute top-4 left-4 bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 shadow-2xl">
        <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
          <Clock className="w-3 h-3 text-white" />
          <span>DELIVERY SPEED</span>
        </div>
        <div className="text-base sm:text-lg font-bold font-mono text-white tracking-tight mt-0.5">
          30–60 DAYS
        </div>
      </div>

      {/* Badge 2: Waste & Quality (Bottom Left) */}
      <div className="absolute bottom-6 left-4 space-y-2">
        <div className="bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2 shadow-2xl">
          <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
            MATERIAL WASTE
          </div>
          <div className="text-sm sm:text-base font-bold font-mono text-white tracking-tight">
            ZERO FACTORY WASTE
          </div>
        </div>

        <div className="bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5 shadow-2xl flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-white" />
          <span className="text-[10px] font-mono font-bold text-white tracking-wider uppercase">
            30+ YEAR LIFESPAN
          </span>
        </div>
      </div>

      {/* Badge 3: Social Impact (Bottom Right) */}
      <div className="absolute bottom-6 right-4 bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:p-3.5 shadow-2xl w-40">
        <div className="flex items-center justify-between text-[9px] font-mono text-neutral-400 mb-1">
          <span>WORKFORCE</span>
          <span className="text-white font-bold">KERALA</span>
        </div>
        <div className="text-lg font-black font-mono text-white">
          80% WOMEN
        </div>
        <div className="text-[8px] font-mono text-neutral-500 uppercase mt-0.5">
          Skilled Manufacturing
        </div>
      </div>

    </div>
  );
}
