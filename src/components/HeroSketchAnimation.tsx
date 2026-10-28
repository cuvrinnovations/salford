'use client';

import { useState, useEffect, useRef } from 'react';
import { Zap, Activity, Compass } from 'lucide-react';

export default function HeroSketchAnimation() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [carProgress, setCarProgress] = useState(0);
  const [liveKW, setLiveKW] = useState(350);
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth car animation along highway
  useEffect(() => {
    let animId: number;
    const animateCar = () => {
      setCarProgress((prev) => (prev >= 1 ? 0 : prev + 0.003));
      animId = requestAnimationFrame(animateCar);
    };
    animId = requestAnimationFrame(animateCar);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Subtle live power fluctuation
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveKW(+(348 + Math.random() * 4).toFixed(1));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // Subtle 3D cursor parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Compute car position along isometric highway line: (160, 225) to (760, 435)
  const carX = 160 + (760 - 160) * carProgress;
  const carY = 225 + (435 - 225) * carProgress;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-[4/3] max-w-2xl mx-auto flex items-center justify-center select-none"
      style={{
        perspective: '1200px',
      }}
    >
      {/* Inline styles for subtle continuous sketch animations */}
      <style>{`
        @keyframes laserSweep {
          0% { transform: translateX(80px); opacity: 0; }
          15% { opacity: 0.65; }
          85% { opacity: 0.65; }
          100% { transform: translateX(720px); opacity: 0; }
        }

        @keyframes energyStream {
          0% { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }

        @keyframes laneDashes {
          0% { stroke-dashoffset: 24; }
          100% { stroke-dashoffset: 0; }
        }

        .anim-laser {
          animation: laserSweep 5.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .anim-energy-trace {
          stroke-dasharray: 6 8;
          animation: energyStream 1.1s linear infinite;
        }

        .anim-highway-dashes {
          stroke-dasharray: 8 10;
          animation: laneDashes 0.75s linear infinite;
        }
      `}</style>

      {/* Responsive 3D Parallax Canvas Container */}
      <div
        className="relative w-full h-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateY(${mousePos.x * 12}deg) rotateX(${-mousePos.y * 12}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        
        {/* Layer 1: Seamless High-Precision Isometric Vector Architectural Sketch */}
        <svg
          viewBox="0 0 800 500"
          className="w-full h-full overflow-visible drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
        >
          {/* Defs: Hairline Glow Filters & Gradients */}
          <defs>
            <linearGradient id="beamGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ======================================================== */}
          {/* 1. ISOMETRIC HIGHWAY EXPRESSWAY (Bottom Right Axis)       */}
          {/* ======================================================== */}
          <g id="highway-plane">
            {/* Dark Highway Asphalt Foundation */}
            <polygon
              points="140,240 760,450 780,430 160,220"
              fill="#060606"
              stroke="#202020"
              strokeWidth="1"
            />
            {/* Road Bed Borders */}
            <line x1="140" y1="240" x2="760" y2="450" stroke="#333333" strokeWidth="1.2" />
            <line x1="160" y1="220" x2="780" y2="430" stroke="#333333" strokeWidth="1.2" />

            {/* Inner Highway Lane Guides */}
            <line x1="147" y1="233" x2="767" y2="443" stroke="#222222" strokeWidth="1" />
            <line x1="153" y1="227" x2="773" y2="437" stroke="#222222" strokeWidth="1" />

            {/* Animated Dashed Highway Centerline */}
            <line
              x1="150"
              y1="230"
              x2="770"
              y2="440"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeOpacity="0.8"
              className="anim-highway-dashes"
            />

            {/* Cruising Autonomous Electric Vehicle with Dynamic Glow Trail */}
            <g transform={`translate(${carX}, ${carY})`}>
              {/* Headlight Beam Cone */}
              <polygon
                points="0,0 35,12 28,3"
                fill="#FFFFFF"
                opacity="0.18"
              />
              {/* Vehicle Body Shadow */}
              <polygon
                points="-10,-3 12,5 14,8 -8,0"
                fill="#000000"
                opacity="0.8"
              />
              {/* Sleek Aerodynamic Vehicle Body (White Wireframe) */}
              <polygon
                points="-12,-4 8,3 12,7 -8,0"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="0.8"
              />
              {/* Glass Cockpit */}
              <polygon
                points="-6,-2 4,1 2,4 -6,1"
                fill="#0A0A0A"
              />
              {/* LED Headlight Accent */}
              <circle cx="11" cy="6" r="1.2" fill="#FFFFFF" filter="url(#softGlow)" />
              {/* Trailing Taillight Streak */}
              <line
                x1="-12"
                y1="-4"
                x2="-32"
                y2="-11"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
            </g>

            {/* FastTag RFID Barrier Feeder Line */}
            <path
              d="M 390,310 Q 440,325 480,335"
              fill="none"
              stroke="#444444"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Barrier Gate Sensor */}
            <line x1="475" y1="330" x2="490" y2="338" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="475" cy="330" r="2" fill="#FFFFFF" />
          </g>

          {/* ======================================================== */}
          {/* 2. MAIN TRANSIT LOUNGE PAVILION (Upper Wireframe Mass)   */}
          {/* ======================================================== */}
          <g id="transit-pavilion">
            {/* Foundation Slab */}
            <polygon
              points="420,130 670,210 630,270 380,190"
              fill="#080808"
              stroke="#262626"
              strokeWidth="1"
            />

            {/* Front Architectural Glass Wall */}
            <polygon
              points="380,190 630,270 630,200 380,120"
              fill="#0A0A0A"
              fillOpacity="0.75"
              stroke="#555555"
              strokeWidth="1.2"
            />

            {/* Clean Vertical Facade Columns */}
            <line x1="430" y1="206" x2="430" y2="136" stroke="#3A3A3A" strokeWidth="1" />
            <line x1="480" y1="222" x2="480" y2="152" stroke="#3A3A3A" strokeWidth="1" />
            <line x1="530" y1="238" x2="530" y2="168" stroke="#3A3A3A" strokeWidth="1" />
            <line x1="580" y1="254" x2="580" y2="184" stroke="#3A3A3A" strokeWidth="1" />

            {/* Side Elevation Wall */}
            <polygon
              points="630,270 670,210 670,140 630,200"
              fill="#060606"
              stroke="#444444"
              strokeWidth="1"
            />

            {/* Floating Roof Overhang Structure */}
            <polygon
              points="360,115 640,205 680,135 400,45"
              fill="#101010"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />

            {/* Rooftop Helipad Perimeter & 'H' Inscription */}
            <ellipse
              cx="540"
              cy="125"
              rx="28"
              ry="15"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeDasharray="4 3"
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

            {/* Interior Executive Suite Perspective Lines */}
            <line x1="440" y1="185" x2="470" y2="195" stroke="#262626" strokeWidth="0.8" />
            <line x1="500" y1="205" x2="530" y2="215" stroke="#262626" strokeWidth="0.8" />
            <line x1="560" y1="225" x2="590" y2="235" stroke="#262626" strokeWidth="0.8" />
          </g>

          {/* ======================================================== */}
          {/* 3. 350kW DUAL-WING SOLAR CANOPY & EV SUPERGRID            */}
          {/* ======================================================== */}
          <g id="solar-supergrid-canopy">
            {/* Ground Level Charging Bays Floor */}
            <polygon
              points="200,280 480,370 420,440 140,350"
              fill="#080808"
              stroke="#202020"
              strokeWidth="1"
            />

            {/* Bay Parking Divider Lines */}
            <line x1="220" y1="290" x2="160" y2="360" stroke="#333333" strokeWidth="1" />
            <line x1="280" y1="310" x2="220" y2="380" stroke="#333333" strokeWidth="1" />
            <line x1="340" y1="330" x2="280" y2="400" stroke="#333333" strokeWidth="1" />
            <line x1="400" y1="350" x2="340" y2="420" stroke="#333333" strokeWidth="1" />

            {/* 4 Standardized 350kW Fast Charging Pedestals */}
            {[
              { x: 235, y: 285 },
              { x: 295, y: 305 },
              { x: 355, y: 325 },
              { x: 415, y: 345 },
            ].map((ped, idx) => (
              <g key={idx}>
                {/* Dispenser Unit */}
                <rect
                  x={ped.x - 3}
                  y={ped.y - 18}
                  width="7"
                  height="20"
                  fill="#FFFFFF"
                  stroke="#000000"
                  strokeWidth="0.6"
                />
                {/* Active Status Indicator */}
                <circle cx={ped.x + 0.5} cy={ped.y - 12} r="1.2" fill="#000000" />
                {/* Liquid-Cooled Cable Line */}
                <path
                  d={`M ${ped.x + 2},${ped.y - 10} Q ${ped.x + 10},${ped.y - 4} ${ped.x + 12},${ped.y + 6}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="0.8"
                />
              </g>
            ))}

            {/* Heavy Structural Steel Canopy Columns */}
            <line x1="260" y1="315" x2="260" y2="245" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="380" y1="355" x2="380" y2="285" stroke="#FFFFFF" strokeWidth="2.5" />

            {/* Dual Angled Photovoltaic Wings */}
            {/* Wing 1 (Left) */}
            <polygon
              points="160,230 350,170 380,240 190,300"
              fill="#0C0C0C"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            {/* Wing 2 (Right) */}
            <polygon
              points="350,170 540,110 570,180 380,240"
              fill="#101010"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />

            {/* Clean Solar Photovoltaic Grid Hatching */}
            <g stroke="#2C2C2C" strokeWidth="0.7">
              <line x1="205" y1="215" x2="235" y2="285" />
              <line x1="250" y1="200" x2="280" y2="270" />
              <line x1="295" y1="185" x2="325" y2="255" />
              <line x1="175" y1="265" x2="365" y2="205" />

              <line x1="395" y1="155" x2="425" y2="225" />
              <line x1="440" y1="140" x2="470" y2="210" />
              <line x1="485" y1="125" x2="515" y2="195" />
              <line x1="365" y1="205" x2="555" y2="145" />
            </g>

            {/* Animated Energy Currents: Canopy to 350kW Dispensers */}
            <path
              d="M 365,205 L 365,280 L 235,285"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              className="anim-energy-trace"
            />
            <path
              d="M 365,280 L 415,345"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              className="anim-energy-trace"
            />
          </g>

          {/* ======================================================== */}
          {/* 4. LIDAR SCANNING SWEEP & BLUEPRINT DIMENSION MARKS       */}
          {/* ======================================================== */}
          {/* Vertical LiDAR Laser Beam */}
          <line
            x1="0"
            y1="30"
            x2="0"
            y2="470"
            stroke="url(#beamGradient)"
            strokeWidth="2"
            className="anim-laser pointer-events-none"
          />

          {/* Subtle Dimension Line: 180m Span */}
          <g stroke="#555555" strokeWidth="0.8">
            <line x1="130" y1="365" x2="410" y2="455" />
            <line x1="125" y1="360" x2="135" y2="370" />
            <line x1="405" y1="450" x2="415" y2="460" />
          </g>
          <text
            x="235"
            y="426"
            fill="#777777"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="1"
          >
            SPAN // 180.0 METERS [4.0 ACRES]
          </text>

          {/* Hotspot Radar Pulse at Node 01 */}
          <g transform="translate(355, 325)">
            <circle cx="0" cy="0" r="10" fill="none" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
            <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
            <circle cx="0" cy="0" r="7" fill="none" stroke="#FFFFFF" strokeWidth="1" className="animate-ping" />
          </g>

          {/* Technical Blueprint Corner Crosshairs */}
          <g stroke="#333333" strokeWidth="1" fill="none">
            <path d="M 20,40 L 20,20 L 40,20" />
            <path d="M 760,20 L 780,20 L 780,40" />
            <path d="M 20,440 L 20,460 L 40,460" />
            <path d="M 780,440 L 780,460 L 760,460" />
          </g>
        </svg>

        {/* ======================================================== */}
        {/* Layer 2: Floating Translucent HUD Telemetry Cards         */}
        {/* ======================================================== */}
        
        {/* Card 1: Live Grid Load (Top Left) */}
        <div
          className="absolute top-4 sm:top-8 left-2 sm:left-6 bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 shadow-2xl transition-transform duration-200"
          style={{
            transform: `translateZ(30px) translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)`,
          }}
        >
          <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-white" />
            <span>GRID LOAD</span>
          </div>
          <div className="text-base sm:text-xl font-bold font-mono text-white tracking-tight mt-0.5">
            {liveKW} kW DC
          </div>
        </div>

        {/* Card 2: Uptime & Status (Bottom Left) */}
        <div
          className="absolute bottom-16 sm:bottom-20 left-2 sm:left-6 space-y-2 transition-transform duration-200"
          style={{
            transform: `translateZ(40px) translate(${mousePos.x * -12}px, ${mousePos.y * -12}px)`,
          }}
        >
          <div className="bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2 shadow-2xl">
            <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
              UPTIME
            </div>
            <div className="text-sm sm:text-lg font-bold font-mono text-white tracking-tight">
              99.98%
            </div>
          </div>

          <div className="bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5 shadow-2xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-white tracking-wider uppercase">
              NH-66 ACTIVE
            </span>
          </div>
        </div>

        {/* Card 3: Corridor Route Schematic Minimap (Bottom Right) */}
        <div
          className="absolute bottom-6 sm:bottom-10 right-2 sm:right-6 bg-[#0E0E0E]/85 backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:p-3.5 shadow-2xl w-36 sm:w-44 transition-transform duration-200"
          style={{
            transform: `translateZ(35px) translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`,
          }}
        >
          <div className="flex items-center justify-between text-[9px] font-mono text-neutral-400 mb-2">
            <span className="flex items-center gap-1">
              <Compass className="w-3 h-3 text-white" />
              <span>CORRIDOR</span>
            </span>
            <span className="text-white font-bold">5 HUBS</span>
          </div>

          {/* Minimal Vector Transit Route Schematic */}
          <svg viewBox="0 0 100 40" className="w-full h-8 stroke-white fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round">
            <path d="M 5,35 L 25,35 L 45,15 L 75,15 L 95,5" />
            <circle cx="5" cy="35" r="2.5" className="fill-white" />
            <circle cx="25" cy="35" r="2.5" className="fill-white" />
            <circle cx="45" cy="15" r="3" className="fill-white animate-ping" />
            <circle cx="45" cy="15" r="2.5" className="fill-white" />
            <circle cx="75" cy="15" r="2.5" className="fill-white" />
            <circle cx="95" cy="5" r="2.5" className="fill-white" />
          </svg>
          <div className="flex justify-between text-[8px] font-mono text-neutral-500 mt-1">
            <span>KOCHI</span>
            <span className="text-white font-bold">THRISSUR</span>
            <span>TVM</span>
          </div>
        </div>

      </div>
    </div>
  );
}
