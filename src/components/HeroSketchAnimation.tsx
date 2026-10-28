'use client';

import { useState, useEffect } from 'react';
import { Zap, Activity, Radio, Cpu, Layers } from 'lucide-react';

export default function HeroSketchAnimation() {
  const [activeTab, setActiveTab] = useState<'grid' | 'solar' | 'traffic'>('grid');
  const [liveKW, setLiveKW] = useState(348.6);
  const [carPos, setCarPos] = useState(0);

  // Live micro-telemetry fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveKW((prev) => +(345 + Math.random() * 6).toFixed(1));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Smooth car highway loop
  useEffect(() => {
    const carInterval = setInterval(() => {
      setCarPos((prev) => (prev >= 100 ? 0 : prev + 1.25));
    }, 50);
    return () => clearInterval(carInterval);
  }, []);

  return (
    <div className="relative w-full aspect-[16/11] sm:aspect-[4/3] rounded-3xl bg-[#080808] border border-[#222222] p-2.5 sm:p-4 flex flex-col justify-between overflow-hidden shadow-2xl select-none group">
      
      {/* Inline Keyframe Animations */}
      <style>{`
        @keyframes blueprintScan {
          0% { transform: translateX(-10%); opacity: 0; }
          15% { opacity: 0.8; }
          85% { opacity: 0.8; }
          100% { transform: translateX(820px); opacity: 0; }
        }

        @keyframes energyPulse {
          0% { stroke-dashoffset: 60; }
          100% { stroke-dashoffset: 0; }
        }

        @keyframes highwayFlow {
          0% { stroke-dashoffset: 32; }
          100% { stroke-dashoffset: 0; }
        }

        @keyframes sketchDash {
          0% { stroke-dashoffset: 300; }
          100% { stroke-dashoffset: 0; }
        }

        .anim-scanline {
          animation: blueprintScan 6s ease-in-out infinite;
        }

        .anim-energy {
          stroke-dasharray: 6 6;
          animation: energyPulse 1.2s linear infinite;
        }

        .anim-highway {
          stroke-dasharray: 8 8;
          animation: highwayFlow 0.8s linear infinite;
        }

        .anim-draw {
          stroke-dasharray: 300;
          animation: sketchDash 3s ease-out forwards;
        }
      `}</style>

      {/* Top Sketch Toolbar: Minimalist CAD Controls */}
      <div className="relative z-20 flex items-center justify-between pb-3 border-b border-[#1A1A1A] text-[10px] font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-white font-bold tracking-wider">CAD // DRAFT 04</span>
          <span className="text-neutral-500 hidden sm:inline">| NH-66 HIGHWAY TERMINAL</span>
        </div>

        {/* Interactive Layer Toggles */}
        <div className="flex items-center gap-1 bg-[#121212] p-0.5 rounded-lg border border-[#242424]">
          <button
            onClick={() => setActiveTab('grid')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'grid' ? 'bg-white text-black font-bold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            350kW GRID
          </button>
          <button
            onClick={() => setActiveTab('solar')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'solar' ? 'bg-white text-black font-bold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            SOLAR ROOF
          </button>
          <button
            onClick={() => setActiveTab('traffic')}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              activeTab === 'traffic' ? 'bg-white text-black font-bold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            HIGHWAY FLOW
          </button>
        </div>
      </div>

      {/* Main SVG Blueprint Drafting Surface */}
      <div className="relative w-full flex-1 overflow-hidden my-1 flex items-center justify-center">
        
        {/* Background Isometric Grid Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)] opacity-60" />

        <svg
          viewBox="0 0 800 480"
          className="w-full h-full relative z-10 overflow-visible"
        >
          {/* Vertical Laser LiDAR Scanner Beam */}
          <line
            x1="0"
            y1="20"
            x2="0"
            y2="460"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.8"
            className="anim-scanline pointer-events-none"
          />

          {/* ========================================================= */}
          {/* 1. HIGHWAY LANES (Isometric 6-Lane National Expressway)    */}
          {/* ========================================================= */}
          <g id="highway-system" opacity={activeTab === 'solar' ? 0.35 : 1}>
            {/* Outer Road Bed Boundary */}
            <polygon
              points="140,240 760,450 780,430 160,220"
              fill="#0F0F0F"
              stroke="#2A2A2A"
              strokeWidth="1"
            />
            
            {/* Road Surface */}
            <polygon
              points="150,235 770,445 760,420 140,210"
              fill="#0A0A0A"
              stroke="#333333"
              strokeWidth="1"
            />

            {/* Continuous Highway Lane Dividers */}
            <line x1="145" y1="222" x2="765" y2="432" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="150" y1="230" x2="770" y2="440" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.4" />

            {/* Animated Dashed Lane Centerlines */}
            <line
              x1="147"
              y1="226"
              x2="767"
              y2="436"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              className="anim-highway"
            />

            {/* Live Moving Autonomous EV on Highway */}
            {(() => {
              const startX = 160;
              const startY = 227;
              const endX = 750;
              const endY = 428;
              const curX = startX + (endX - startX) * (carPos / 100);
              const curY = startY + (endY - startY) * (carPos / 100);
              return (
                <g transform={`translate(${curX}, ${curY})`}>
                  {/* Car Headlight Beam */}
                  <polygon
                    points="0,0 26,9 20,4"
                    fill="white"
                    opacity="0.25"
                  />
                  {/* Vehicle Body */}
                  <polygon
                    points="-12,-4 8,3 12,7 -8,0"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="0.8"
                  />
                  {/* Cabin Glass */}
                  <polygon
                    points="-6,-2 4,1 2,3 -8,0"
                    fill="#000000"
                  />
                  {/* Rear Trail */}
                  <line
                    x1="-14"
                    y1="-5"
                    x2="-28"
                    y2="-10"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    strokeOpacity="0.5"
                  />
                </g>
              );
            })()}

            {/* Ingress Feeder Ramp to Campus */}
            <path
              d="M 380,305 C 430,320 480,325 520,335"
              fill="none"
              stroke="#444444"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {/* Speed RFID Barrier */}
            <line x1="510" y1="328" x2="525" y2="335" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="510" cy="328" r="2" fill="#FFFFFF" />
          </g>

          {/* ========================================================= */}
          {/* 2. MAIN PAVILION & TRANSIT LOUNGE (Upper Center Wireframe)*/}
          {/* ========================================================= */}
          <g id="main-building" opacity={activeTab === 'traffic' ? 0.4 : 1}>
            {/* Foundation Slab */}
            <polygon
              points="420,130 670,210 630,270 380,190"
              fill="#0D0D0D"
              stroke="#2A2A2A"
              strokeWidth="1"
            />

            {/* Front Glass Facade Walls */}
            <polygon
              points="380,190 630,270 630,200 380,120"
              fill="#080808"
              fillOpacity="0.8"
              stroke="#555555"
              strokeWidth="1.2"
            />

            {/* Architectural Mullions / Vertical Columns */}
            <line x1="430" y1="206" x2="430" y2="136" stroke="#444444" strokeWidth="1" />
            <line x1="480" y1="222" x2="480" y2="152" stroke="#444444" strokeWidth="1" />
            <line x1="530" y1="238" x2="530" y2="168" stroke="#444444" strokeWidth="1" />
            <line x1="580" y1="254" x2="580" y2="184" stroke="#444444" strokeWidth="1" />

            {/* Side Wall */}
            <polygon
              points="630,270 670,210 670,140 630,200"
              fill="#060606"
              stroke="#444444"
              strokeWidth="1"
            />

            {/* Roof Canopy Overhang */}
            <polygon
              points="360,115 640,205 680,135 400,45"
              fill="#121212"
              fillOpacity="0.9"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />

            {/* Rooftop Helipad Circle & Markings */}
            <ellipse
              cx="540"
              cy="125"
              rx="30"
              ry="16"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeDasharray="4 2"
            />
            <text
              x="533"
              y="131"
              fill="#FFFFFF"
              fontSize="12"
              fontFamily="monospace"
              fontWeight="bold"
            >
              H
            </text>

            {/* Lounge Interior Perspective Furniture Lines (Blueprint Wireframe) */}
            <line x1="440" y1="185" x2="470" y2="195" stroke="#333333" strokeWidth="0.8" />
            <line x1="500" y1="205" x2="530" y2="215" stroke="#333333" strokeWidth="0.8" />
            <line x1="560" y1="225" x2="590" y2="235" stroke="#333333" strokeWidth="0.8" />
          </g>

          {/* ========================================================= */}
          {/* 3. 350kW SOLAR SUPERGRID CANOPY (Center Main)              */}
          {/* ========================================================= */}
          <g id="solar-supergrid" opacity={activeTab === 'traffic' ? 0.5 : 1}>
            {/* Ground Parking Bays Floor */}
            <polygon
              points="200,280 480,370 420,440 140,350"
              fill="#0A0A0A"
              stroke="#242424"
              strokeWidth="1"
            />

            {/* Bay Markings */}
            <line x1="220" y1="290" x2="160" y2="360" stroke="#333333" strokeWidth="1" />
            <line x1="280" y1="310" x2="220" y2="380" stroke="#333333" strokeWidth="1" />
            <line x1="340" y1="330" x2="280" y2="400" stroke="#333333" strokeWidth="1" />
            <line x1="400" y1="350" x2="340" y2="420" stroke="#333333" strokeWidth="1" />

            {/* 350kW Liquid-Cooled Charger Pedestals */}
            {[
              { x: 235, y: 285 },
              { x: 295, y: 305 },
              { x: 355, y: 325 },
              { x: 415, y: 345 },
            ].map((ped, idx) => (
              <g key={idx}>
                {/* Dispenser Body */}
                <rect
                  x={ped.x - 3}
                  y={ped.y - 18}
                  width="7"
                  height="20"
                  fill="#FFFFFF"
                  stroke="#000000"
                  strokeWidth="0.5"
                />
                {/* Active LED status dot */}
                <circle cx={ped.x + 0.5} cy={ped.y - 12} r="1.2" fill="#000000" />
                {/* Charging Cable */}
                <path
                  d={`M ${ped.x + 2},${ped.y - 10} Q ${ped.x + 10},${ped.y - 4} ${ped.x + 12},${ped.y + 6}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.8"
                />
              </g>
            ))}

            {/* Solar Canopy Support Columns */}
            <line x1="260" y1="315" x2="260" y2="245" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="380" y1="355" x2="380" y2="285" stroke="#FFFFFF" strokeWidth="2.5" />

            {/* Suspended Dual Solar Canopy Wings */}
            {/* Left Solar Wing */}
            <polygon
              points="160,230 350,170 380,240 190,300"
              fill="#101010"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            {/* Right Solar Wing */}
            <polygon
              points="350,170 540,110 570,180 380,240"
              fill="#141414"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />

            {/* Photovoltaic Cell Grid Hatching */}
            <g stroke="#333333" strokeWidth="0.7">
              {/* Left wing grid */}
              <line x1="205" y1="215" x2="235" y2="285" />
              <line x1="250" y1="200" x2="280" y2="270" />
              <line x1="295" y1="185" x2="325" y2="255" />
              <line x1="175" y1="265" x2="365" y2="205" />

              {/* Right wing grid */}
              <line x1="395" y1="155" x2="425" y2="225" />
              <line x1="440" y1="140" x2="470" y2="210" />
              <line x1="485" y1="125" x2="515" y2="195" />
              <line x1="365" y1="205" x2="555" y2="145" />
            </g>

            {/* High-Current Energy Traces from Solar Canopy to Chargers */}
            <path
              d="M 365,205 L 365,280 L 235,285"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              className={activeTab !== 'traffic' ? 'anim-energy' : ''}
            />
            <path
              d="M 365,280 L 415,345"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              className={activeTab !== 'traffic' ? 'anim-energy' : ''}
            />
          </g>

          {/* ========================================================= */}
          {/* 4. TECHNICAL ANNOTATIONS & INTERACTIVE DIMENSION MARKERS   */}
          {/* ========================================================= */}
          {/* Dimension Marker: 4.0 Acre Campus Span */}
          <g stroke="#666666" strokeWidth="0.8">
            <line x1="130" y1="365" x2="410" y2="455" />
            <line x1="125" y1="360" x2="135" y2="370" />
            <line x1="405" y1="450" x2="415" y2="460" />
          </g>
          <text
            x="240"
            y="425"
            fill="#888888"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1"
          >
            SPAN // 180.0 METERS [4.0 ACRES]
          </text>

          {/* Interactive Hotspot 1: 350kW Dispenser */}
          <g className="cursor-pointer group/node" transform="translate(355, 325)">
            <circle cx="0" cy="0" r="10" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.4" />
            <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="7" fill="none" stroke="#FFFFFF" strokeWidth="1" className="animate-ping" />
            <text
              x="12"
              y="3"
              fill="#FFFFFF"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
            >
              [NODE 01: 350kW DC]
            </text>
          </g>

          {/* Interactive Hotspot 2: Solar Rooftop */}
          <g className="cursor-pointer group/node" transform="translate(450, 150)">
            <circle cx="0" cy="0" r="8" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.4" />
            <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
            <text
              x="12"
              y="3"
              fill="#FFFFFF"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
            >
              [NODE 02: 450kW SOLAR]
            </text>
          </g>

          {/* Corner Framing Reticles */}
          <g stroke="#444444" strokeWidth="1" fill="none">
            <path d="M 20,40 L 20,20 L 40,20" />
            <path d="M 760,20 L 780,20 L 780,40" />
            <path d="M 20,440 L 20,460 L 40,460" />
            <path d="M 780,440 L 780,460 L 760,460" />
          </g>
        </svg>

      </div>

      {/* Bottom Telemetry HUD Line: Real-Time Dynamic Indicators */}
      <div className="relative z-20 pt-2.5 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
        <div className="flex items-center gap-3 text-neutral-400">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-white" />
            <span>GRID LOAD:</span>
            <span className="text-white font-bold">{liveKW} kW</span>
          </div>

          <span className="text-neutral-700">|</span>

          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-white" />
            <span>SOLAR FLUX:</span>
            <span className="text-white font-bold">94.8%</span>
          </div>

          <span className="text-neutral-700 hidden sm:inline">|</span>

          <div className="hidden sm:flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-white" />
            <span>NH-66 LINK:</span>
            <span className="text-white font-bold">100% ONLINE</span>
          </div>
        </div>

        <div className="text-neutral-500 font-mono text-[9px] uppercase tracking-wider">
          ISOMETRIC VECTOR DRAFT // V2.8
        </div>
      </div>

    </div>
  );
}
