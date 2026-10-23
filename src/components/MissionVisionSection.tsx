'use client';

import { useState, useId } from 'react';
import { ShieldCheck, Zap, HeartHandshake, Leaf, ArrowRight, Check } from 'lucide-react';

export default function MissionVisionSection() {
  const [safetyPriority, setSafetyPriority] = useState(8);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const rawId = useId().replace(/:/g, '');
  const clipId = `clip-roi-${rawId}`;
  const maskId = `mask-roi-${rawId}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section id="vision" className="relative w-full py-20 px-4 sm:px-8 lg:px-12 bg-white text-[#052424] overflow-hidden select-none">
      
      {/* SVG Definitions for the exact clip-path: var(--d27fb6da) notch shape */}
      <svg className="absolute w-0 h-0 pointer-events-none" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            {/*
              Top edge: flat from 0 to 0.52, dips down to 0.045 at 0.56, flat to 0.72, rises back up to 0 at 0.76, flat to 1.
              Right edge: straight to 1, 1.
              Bottom edge: straight to 0, 1.
              Left edge: straight up to 0.60, steps inward to 0.025 between 0.60 and 0.42, then straight up to 0, 0.
            */}
            <path
              d="M 0.02,0
                 L 0.52,0
                 Q 0.535,0 0.54,0.012
                 L 0.545,0.024
                 Q 0.55,0.028 0.56,0.028
                 L 0.70,0.028
                 Q 0.71,0.028 0.715,0.024
                 L 0.72,0.012
                 Q 0.725,0 0.74,0
                 L 0.98,0
                 Q 1,0 1,0.02
                 L 1,0.98
                 Q 1,1 0.98,1
                 L 0.02,1
                 Q 0,1 0,0.98
                 L 0,0.56
                 Q 0,0.54 0.008,0.535
                 L 0.012,0.53
                 Q 0.016,0.525 0.016,0.51
                 L 0.016,0.47
                 Q 0.016,0.455 0.012,0.45
                 L 0.008,0.445
                 Q 0,0.44 0,0.42
                 L 0,0.02
                 Q 0,0 0.02,0
                 Z"
            />
          </clipPath>

          {/* Glowing laser line filter */}
          <filter id={`laser-glow-${rawId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* ============================================================== */}
          {/* LEFT PANEL: Light / White Section (Our Vision)                 */}
          {/* ============================================================== */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 sm:py-4 pr-0 lg:pr-6">
            <div>
              {/* Header Label matching screenshot */}
              <p className="text-[11px] font-mono tracking-widest uppercase text-slate-500 font-semibold mb-2">
                [ INSTITUTIONAL CHARTER • GOVT. OF INDIA ]
              </p>

              {/* Title matching screenshot */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#052424] tracking-tight leading-[1.1] mb-10">
                Our Guiding Vision for National Highway 66:
              </h2>

              {/* Form Grid with clean underline dividers matching screenshot */}
              <div className="space-y-6">
                
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-[#052424]/70 font-medium block mb-1">
                      Corridor highway length
                    </label>
                    <div className="text-base sm:text-lg font-bold text-[#052424] pb-2 font-mono">
                      592 km Coastal Spine
                    </div>
                    <div className="h-px w-full bg-[#052424]/15" />
                  </div>

                  <div>
                    <label className="text-xs text-[#052424]/70 font-medium block mb-1">
                      Integrated 4-acre highway cities
                    </label>
                    <div className="text-base sm:text-lg font-bold text-[#052424] pb-2 font-mono">
                      5 Strategic Hubs
                    </div>
                    <div className="h-px w-full bg-[#052424]/15" />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-[#052424]/70 font-medium block mb-1">
                      Operating service window
                    </label>
                    <div className="text-base sm:text-lg font-bold text-[#052424] pb-2 font-mono">
                      365 Days / 24 Hours
                    </div>
                    <div className="h-px w-full bg-[#052424]/15" />
                  </div>

                  <div>
                    <label className="text-xs text-[#052424]/70 font-medium block mb-1">
                      Clean solar microgrid generation
                    </label>
                    <div className="text-base sm:text-lg font-bold text-[#052424] pb-2 font-mono">
                      100% Renewable Offset
                    </div>
                    <div className="h-px w-full bg-[#052424]/15" />
                  </div>
                </div>

                {/* Full Width Row 3 */}
                <div>
                  <label className="text-xs text-[#052424]/70 font-medium block mb-1">
                    Multi-State Statutory Cooperative Society registration
                  </label>
                  <div className="text-base sm:text-lg font-bold text-[#052424] pb-2 font-mono flex items-center justify-between">
                    <span>MSCS/CR/1691/2026</span>
                    <span className="text-xs font-sans text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-semibold">
                      ✓ Central Registrar Recognized
                    </span>
                  </div>
                  <div className="h-px w-full bg-[#052424]/15" />
                </div>

                {/* Interactive Slider matching screenshot */}
                <div className="pt-4">
                  <label className="text-xs sm:text-sm font-semibold text-[#052424] block mb-3">
                    How critical is driver dignity and zero-emission highway infrastructure?
                  </label>

                  <div className="relative w-full">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={safetyPriority}
                      onChange={(e) => setSafetyPriority(Number(e.target.value))}
                      className="w-full h-1.5 bg-[#052424]/20 rounded-lg appearance-none cursor-pointer accent-[#052424]"
                    />
                    <div className="flex justify-between items-center text-[10px] sm:text-xs font-mono font-bold text-[#052424]/60 mt-2">
                      <span>1 - LOW</span>
                      <span className="text-[#052424] bg-[#052424]/5 px-2 py-0.5 rounded">
                        {safetyPriority} - {safetyPriority > 7 ? 'ABSOLUTE MANDATE' : 'MEDIUM'}
                      </span>
                      <span>10 - HIGH</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <p className="mt-8 text-xs text-[#052424]/60 leading-relaxed font-sans">
              Salford transforms fragmented highway road trips into a standardized, dignified public-cooperative ecosystem where every family, traveler, and long-haul transport driver finds safety, hygiene, and high-speed energy.
            </p>
          </div>

          {/* ============================================================== */}
          {/* RIGHT PANEL: Dark Notch Container (Our Core Mission)           */}
          {/* Using clip-path: var(--d27fb6da) matching screenshot           */}
          {/* ============================================================== */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative w-full min-h-[580px] p-8 sm:p-10 text-white flex flex-col justify-between shadow-2xl transition-all"
              style={{
                '--d27fb6da': `url(#${clipId})`,
                clipPath: 'var(--d27fb6da)',
                WebkitClipPath: 'var(--d27fb6da)',
                backgroundColor: '#052424', // Terminal Industries signature deep dark green/teal
                backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255, 159, 28, 0.18) 0%, rgba(16, 185, 129, 0.15) 30%, transparent 70%)',
              } as React.CSSProperties}
            >
              
              {/* Mission Header matching screenshot */}
              <div>
                <div className="text-xl sm:text-2xl font-normal tracking-tight text-white/90 mb-1">
                  <span className="font-bold text-white">With Salford</span>{' '}
                  <span className="text-white/60">our mission delivers</span>
                </div>

                <div className="my-3">
                  <p className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-mono">
                    10,000,000+
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-emerald-400 font-mono font-semibold">
                    <span>Target Clean & Dignified Highway Miles</span>
                    <span>•</span>
                    <span className="text-white">100% Zero Emission</span>
                  </div>
                </div>

                {/* Animated Horizontal Laser Line matching screenshot */}
                <div className="relative w-full my-6 py-2">
                  <svg className="w-full h-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 600 12">
                    {/* Base faint track */}
                    <line x1="0" y1="6" x2="600" y2="6" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
                    
                    {/* Glowing traveling laser beam */}
                    <line
                      x1="0"
                      y1="6"
                      x2="600"
                      y2="6"
                      stroke="#FF9F1C"
                      strokeWidth="2"
                      strokeDasharray="120 480"
                      filter={`url(#laser-glow-${rawId})`}
                      className="animate-[dash-route_2.5s_linear_infinite]"
                    />

                    {/* Bright center point */}
                    <circle cx="300" cy="6" r="3.5" fill="#10B981" filter={`url(#laser-glow-${rawId})`} />
                  </svg>
                </div>

                {/* Mission Deliverables by Category matching screenshot */}
                <div className="space-y-3.5 mb-8">
                  <p className="text-xs sm:text-sm font-semibold text-white/90">
                    Mission commitments across National Highway 66:
                  </p>

                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                      <span className="text-white/70">
                        <strong className="text-white">EV Supercharging</strong> (350kW DC Dispensers, 18 Min Top-up):
                      </span>
                      <span className="font-mono font-bold text-white shrink-0 ml-3">
                        32 Bays / Hub
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                      <span className="text-white/70">
                        <strong className="text-white">Commercial Driver Welfare</strong> (Free Snooze Pods, Showers):
                      </span>
                      <span className="font-mono font-bold text-emerald-400 shrink-0 ml-3">
                        Zero Cost Care
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                      <span className="text-white/70">
                        <strong className="text-white">Regional Farm Sourcing</strong> (Malabar Heritage Food Court):
                      </span>
                      <span className="font-mono font-bold text-white shrink-0 ml-3">
                        100% Authentic
                      </span>
                    </div>

                    <div className="flex items-center justify-between py-1">
                      <span className="text-white/70">
                        <strong className="text-white">Emergency Trauma Care</strong> (24/7 Medical Stabilization):
                      </span>
                      <span className="font-mono font-bold text-amber-400 shrink-0 ml-3">
                        &lt; 5 Min Response
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nested Inner Dark Card matching screenshot ("Want to know more?") */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#091F1F]/90 border border-white/10 backdrop-blur-md">
                <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                  Want to partner with Salford?
                </h4>
                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  Enter your email below to receive our complete Vision Charter and commercial wayside tenancy feasibility analysis.
                </p>

                {submitted ? (
                  <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Charter requested! We will reach out shortly.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
                    <div className="flex-1">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-white/60 block mb-1">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent border-b border-white/30 focus:border-orange-400 text-sm text-white placeholder-white/30 pb-1.5 outline-none font-mono transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-orange-500/20 active:scale-95"
                    >
                      SUBMIT
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
