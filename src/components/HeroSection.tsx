'use client';

import { ArrowUpRight } from 'lucide-react';
import HeroSketchAnimation from '@/components/HeroSketchAnimation';

export default function HeroSection() {
  return (
    <section
      id="infrastructure"
      className="relative w-full min-h-[92vh] bg-black text-white flex flex-col justify-between pt-28 sm:pt-36 pb-8 sm:pb-12 overflow-hidden select-none"
    >
      {/* Background Subtle Hairline Grid & Grayscale Cinematic Highway Silhouette */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Semi-Truck Highway Silhouette Video in Pure Monochrome */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/twilight_campus.jpg"
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.16] opacity-30"
        >
          <source src="/assets/Semi-truck_driving_on_highway_1080p_20261024054750.mp4" type="video/mp4" />
          <source src="/assets/hero_semi_truck.mp4" type="video/mp4" />
        </video>

        {/* Minimal 1px Hairline Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,#000_50%,transparent_100%)]" />
      </div>

      {/* Main Two-Column Editorial Hero Container */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full my-auto py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Bold Swiss Architectural Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Minimalist Monospace Status Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[10px] sm:text-xs font-mono text-neutral-400 w-fit mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="tracking-widest uppercase">NH-66 CORRIDOR • ALL SYSTEMS ONLINE</span>
            </div>

            {/* Editorial Pure White Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight text-white uppercase leading-[0.96]">
              INTELLIGENT<br />
              HIGHWAY<br />
              ECOSYSTEM
            </h1>

            {/* Concise Value Proposition */}
            <p className="mt-5 sm:mt-7 text-sm sm:text-base md:text-lg text-neutral-400 max-w-lg font-normal leading-relaxed">
              Standardizing 350kW liquid-cooled EV supergrids, executive corporate suites, and premium wayside transit hubs across National Highway 66.
            </p>

            {/* Action Buttons: Solid High-Contrast Styling */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#amenities"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-wider transition-all duration-150 flex items-center justify-center gap-2 shadow-xl shadow-white/5 hover:scale-[1.02] active:scale-95"
              >
                <span>Explore Infrastructure</span>
                <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
              </a>

              <a
                href="#network"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-black/60 hover:bg-white/10 border border-[#333333] hover:border-white text-white text-xs font-bold uppercase tracking-wider transition-all duration-150 backdrop-blur-sm hover:scale-[1.02] active:scale-95"
              >
                View Corridor Network
              </a>
            </div>

            {/* Monospace Quick Specs */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-[#1C1C1C] grid grid-cols-3 gap-4 font-mono text-xs">
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block tracking-wider">CHARGING SPEED</span>
                <span className="font-bold text-white text-sm">350 kW DC</span>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block tracking-wider">INGRESS TIME</span>
                <span className="font-bold text-white text-sm">&lt; 2.0s RFID</span>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase block tracking-wider">POWER SOURCE</span>
                <span className="font-bold text-white text-sm">100% SOLAR</span>
              </div>
            </div>

          </div>

          {/* Right Column: Seamless Animated Architectural Sketch */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <HeroSketchAnimation />
          </div>

        </div>
      </div>

      {/* Bottom Minimalist Telemetry Line */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full pt-4 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-neutral-500">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px]">
          <span className="text-white font-bold">● 4.0 ACRE STANDARDIZED CAMPUSES</span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-300 font-bold">32 DC FAST CHARGING BAYS</span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-400 font-bold">100% SOLAR POWERED</span>
        </div>

        <div className="text-neutral-500 text-[10px] sm:text-[11px] uppercase tracking-wider font-mono">
          NATIONAL HIGHWAY 66 KERALA GREENFIELD SPINE
        </div>
      </div>

    </section>
  );
}
