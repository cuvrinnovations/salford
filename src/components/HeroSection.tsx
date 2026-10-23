'use client';

import { ArrowDown, Zap, ShieldCheck, Sparkles, Navigation, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Ambient Solar Flare Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[500px] bg-gradient-to-tr from-[#FF9F1C]/25 via-[#E71D36]/20 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-[#00E5FF]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto text-center flex flex-col items-center relative z-10">
        
        {/* Accreditation Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141926]/90 border border-orange-500/30 text-xs font-semibold text-slate-200 mb-6 shadow-lg shadow-orange-500/10 backdrop-blur-md">
          <ShieldCheck className="w-4 h-4 text-orange-400" />
          <span>Salford Multi-State Cooperative Society Ltd.</span>
          <span className="text-slate-500">•</span>
          <span className="text-orange-400 font-mono text-[11px]">MSCS/CR/1691/2026</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.05]">
          The Highway <br />
          <span className="text-nex-gradient">Destination</span> <br />
          Of The Future
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed">
          Kerala’s first 4-acre world-class wayside city network on National Highway 66.
          Experience seamless <strong className="text-white">150kW+ EV Fast Charging</strong>, authentic <strong className="text-white">Malabar Diners</strong>, <strong className="text-white">Executive Boardrooms</strong>, and <strong className="text-white">Luxury Rest Suites</strong>.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#journey"
            className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-nex-gradient text-white text-sm font-extrabold uppercase tracking-wider shadow-xl shadow-orange-500/25 hover:brightness-110 active:scale-95 transition-all"
          >
            <Navigation className="w-4 h-4 fill-white" />
            <span>Experience Highway Journey</span>
          </a>

          <a
            href="#app"
            className="flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#121626]/90 hover:bg-[#1A2035] border border-slate-700 hover:border-orange-500/40 text-slate-200 text-sm font-semibold transition-all backdrop-blur-md"
          >
            <Zap className="w-4 h-4 text-orange-400" />
            <span>Explore NexMile App</span>
          </a>
        </div>

        {/* Highway Live Telemetry Metrics Bar */}
        <div className="mt-16 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 rounded-3xl bg-[#0F1320]/80 border border-slate-800/80 backdrop-blur-2xl shadow-2xl">
          <div className="p-3 text-left border-r border-slate-800/60 last:border-none">
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>42+ Active Bays</span>
            </div>
            <p className="text-lg sm:text-2xl font-black text-white">150kW–350kW</p>
            <p className="text-xs text-slate-400">Ultra-Fast DC EV Chargers</p>
          </div>

          <div className="p-3 text-left border-r border-slate-800/60 last:border-none">
            <div className="flex items-center gap-1.5 text-orange-400 text-xs font-bold mb-1">
              <span>🛣️ NH 66 Corridor</span>
            </div>
            <p className="text-lg sm:text-2xl font-black text-white">5 Prime Hubs</p>
            <p className="text-xs text-slate-400">Kochi to Kasaragod Express</p>
          </div>

          <div className="p-3 text-left border-r border-slate-800/60 last:border-none">
            <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold mb-1">
              <span>⚡ 15-Min Stop</span>
            </div>
            <p className="text-lg sm:text-2xl font-black text-white">Zero Wait Time</p>
            <p className="text-xs text-slate-400">Pre-Order Food & Bay Slot</p>
          </div>

          <div className="p-3 text-left">
            <div className="flex items-center gap-1.5 text-purple-400 text-xs font-bold mb-1">
              <span>🛡️ 24/7 Security</span>
            </div>
            <p className="text-lg sm:text-2xl font-black text-white">4-Acre Campus</p>
            <p className="text-xs text-slate-400">Family Suites & Health Hub</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center gap-2 text-slate-500 animate-bounce">
          <span className="text-[11px] font-bold tracking-widest uppercase text-slate-400">Scroll Down To Drive</span>
          <ArrowDown className="w-4 h-4 text-orange-400" />
        </div>

      </div>

    </section>
  );
}
