'use client';

import { ChevronRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-[#06070B] text-white flex flex-col justify-between select-none pt-32 sm:pt-40 pb-8 sm:pb-12 overflow-hidden"
    >
      {/* Layer 1: Background Full-Screen Cinematic Semi-Truck Highway Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/twilight_campus.jpg"
          className="w-full h-full object-cover object-center brightness-[0.55] contrast-[1.12]"
        >
          <source src="/assets/Semi-truck_driving_on_highway_1080p_20261024054750.mp4" type="video/mp4" />
          <source src="/assets/hero_semi_truck.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Vignettes & Solar Flare Overlays */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#06070B]/40 to-[#06070B]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/60" />
        <div className="absolute top-1/4 left-1/3 w-[300px] sm:w-[600px] h-[250px] sm:h-[400px] bg-gradient-to-tr from-[#FF9F1C]/15 to-[#E71D36]/10 rounded-full blur-[100px] sm:blur-[160px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      {/* Center: The Main Terminal Headline - STRICTLY TWO LINES */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full my-auto py-8 sm:py-16">
        <div className="max-w-5xl">
          {/* High-Impact Editorial Heading - STRICTLY TWO LINES */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.08] sm:leading-[1.04] break-words">
            We have reinvented the highway <br />
            through the <span className="text-nex-gradient">future city.</span>
          </h1>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#journey"
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-nex-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-xl shadow-orange-500/30 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 text-center"
            >
              <span>Experience Highway Journey</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href="#amenities"
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-extrabold uppercase tracking-wider backdrop-blur-md transition-all text-center justify-center"
            >
              Explore Campus Amenities
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Telemetry Line */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-slate-400">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px]">
          <span className="text-emerald-400 font-bold">● 4.0 ACRE STANDARDIZED CAMPUSES</span>
          <span className="text-slate-600">|</span>
          <span className="text-orange-400 font-bold">32 DC FAST CHARGING BAYS</span>
          <span className="text-slate-600">|</span>
          <span className="text-cyan-400 font-bold">100% SOLAR POWERED</span>
        </div>

        <div className="text-slate-400 text-[10px] sm:text-[11px] uppercase tracking-wider">
          NATIONAL HIGHWAY 66 KERALA GREENFIELD SPINE
        </div>
      </div>
    </section>
  );
}
