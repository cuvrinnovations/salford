'use client';

import Image from 'next/image';
import { ChevronRight, Zap, ShieldCheck, MapPin, Gauge } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-[#06070B] text-white flex flex-col justify-between select-none pt-28 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Layer 1: Background Full-Screen Cinematic Architectural Campus Visual */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image
          src="/assets/twilight_campus.jpg"
          alt="Salford Future Highway City 4-Acre Campus Architecture"
          fill
          priority
          className="object-cover object-center brightness-[0.38] contrast-[1.2]"
        />
        
        {/* Cinematic Vignettes & Solar Flare Overlays */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#06070B]/60 to-[#06070B]/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/80" />
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[400px] bg-gradient-to-tr from-[#FF9F1C]/15 to-[#E71D36]/10 rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      {/* Technical HUD Top Layer (Corner Metadata) */}
      <div className="relative z-10 px-6 sm:px-12 max-w-7xl mx-auto w-full flex items-center justify-between text-xs font-mono text-slate-400 mb-8">
        {/* Top Left: Terminal Status */}
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="uppercase tracking-widest text-[11px] text-slate-300 font-bold">
            [ SALFORD OS • NH 66 EXPRESSWAY CORRIDOR ]
          </span>
        </div>

        {/* Top Right: Geographic Coordinates & Elevation */}
        <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-400">
          <span>LAT: 09°58&apos;12&quot;N</span>
          <span>•</span>
          <span>LON: 76°17&apos;44&quot;E</span>
          <span>•</span>
          <span className="text-orange-400 font-bold">KERALA SPINE</span>
        </div>
      </div>

      {/* Center: The Main Terminal-Style Headline & Actions */}
      <div className="relative z-10 px-6 sm:px-12 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12">
        <div className="max-w-4xl">
          
          {/* Statutory Credential Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-orange-400 text-xs font-mono mb-6 backdrop-blur-md">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Salford Multi-State Cooperative Society Ltd • MSCS/CR/1691/2026</span>
          </div>

          {/* High-Impact Editorial Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.04]">
            We have reinvented <br />
            the future of logistics <br />
            <span className="text-nex-gradient">through the highway city.</span>
          </h1>

          {/* Descriptive Subtitle */}
          <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
            Kerala’s standardized 4-acre world-class wayside mobility hubs along National Highway 66 — uniting 350kW DC ultra-fast EV charging, authentic Malabar dining, and luxury executive hospitality into one frictionless flow.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#journey"
              className="px-8 py-4 rounded-2xl bg-nex-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-xl shadow-orange-500/30 hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Experience Highway Journey</span>
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#amenities"
              className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-extrabold uppercase tracking-wider backdrop-blur-md transition-all"
            >
              Explore Campus Amenities
            </a>
          </div>

        </div>
      </div>

      {/* Technical HUD Bottom Layer: 3 Stages Overview & Infrastructure Telemetry */}
      <div className="relative z-10 px-6 sm:px-12 max-w-7xl mx-auto w-full pt-8 border-t border-white/10">
        
        {/* Sequence Pillars Grid (Reinvented • Connected • Automated) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-orange-400 mt-1.5 shrink-0" />
            <div>
              <span className="text-[10px] font-mono text-orange-400 font-bold uppercase tracking-wider block">01 / REINVENTED</span>
              <h4 className="text-sm font-bold text-white mt-0.5">Wayside Logistics Standard</h4>
              <p className="text-xs text-slate-400 mt-1">Replacing chaotic rest stops with 4-acre standardized campuses.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
            <div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">02 / CONNECTED</span>
              <h4 className="text-sm font-bold text-white mt-0.5">350kW Clean Solar Power</h4>
              <p className="text-xs text-slate-400 mt-1">18-minute liquid-cooled DC charging powered by rooftop solar microgrids.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
            <div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">03 / AUTOMATED</span>
              <h4 className="text-sm font-bold text-white mt-0.5">Zero-Stop FastTag Ingress</h4>
              <p className="text-xs text-slate-400 mt-1">Sub-2s RFID barrier clearance and consolidated digital tolling.</p>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400 pt-3">
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 font-bold">● 4.0 ACRES</span>
            <span className="text-slate-600">|</span>
            <span className="text-orange-400 font-bold">32 DC FAST BAYS</span>
            <span className="text-slate-600">|</span>
            <span className="text-cyan-400 font-bold">100% SOLAR</span>
          </div>

          <div className="text-slate-400 text-[11px]">
            NATIONAL HIGHWAY 66 KERALA GREENFIELD SPINE
          </div>
        </div>

      </div>
    </section>
  );
}
