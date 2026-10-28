'use client';

import Image from 'next/image';
import { ArrowUpRight, Zap, Activity, Compass } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-[#06070B] text-white flex flex-col justify-between select-none pt-28 sm:pt-36 pb-8 sm:pb-12 overflow-hidden"
    >
      {/* Layer 1: Background Subtle Grid & Monochrome Ambience */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Cinematic Semi-Truck Highway Video in Black & White */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/twilight_campus.jpg"
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.22] opacity-60"
        >
          <source src="/assets/Semi-truck_driving_on_highway_1080p_20261024054750.mp4" type="video/mp4" />
          <source src="/assets/hero_semi_truck.mp4" type="video/mp4" />
        </video>

        {/* Technical Coordinate Matrix */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_45%,#000_60%,transparent_100%)]" />
        
        {/* Soft Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-[#06070B]/80" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#06070B]/50 to-[#06070B]/95" />
      </div>

      {/* Main Content Area: High-Impact Two-Column Split */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full my-auto py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Bold Swiss Architectural Typography */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-mono font-medium text-zinc-400 w-fit mb-6 sm:mb-8 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="tracking-widest uppercase">NH-66 ACTIVE • ALL SYSTEMS ONLINE</span>
            </div>

            {/* Massive Editorial Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight text-white uppercase leading-[0.98] sm:leading-[0.96]">
              INTELLIGENT<br />
              HIGHWAY<br />
              <span className="text-zinc-200">ECOSYSTEM</span>
            </h1>

            {/* Clean Technical Subtitle */}
            <p className="mt-5 sm:mt-7 text-sm sm:text-base md:text-lg text-zinc-400 max-w-xl font-normal leading-relaxed">
              Pioneering autonomous transit hubs, high-power EV charging corridors, and connected wayside infrastructure.
            </p>

            {/* High-Contrast Action CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#journey"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-black uppercase tracking-wider transition-all duration-200 shadow-xl shadow-white/10 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 text-center"
              >
                <span>EXPLORE INFRASTRUCTURE</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-black stroke-[2.5]" />
              </a>

              <a
                href="#corridors"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-black/60 hover:bg-white/10 border border-white text-white text-xs font-black uppercase tracking-wider transition-all duration-200 hover:scale-[1.02] active:scale-95 backdrop-blur-sm text-center"
              >
                VIEW NH-66 NETWORK
              </a>
            </div>

            {/* Monospace Telemetry Specs */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 font-mono">
              <div>
                <span className="text-[10px] sm:text-[11px] text-zinc-500 uppercase block tracking-wider">CHARGING SPEED</span>
                <span className="text-xs sm:text-sm font-bold text-white">350 kW DC</span>
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-zinc-500 uppercase block tracking-wider">INGRESS CLEARANCE</span>
                <span className="text-xs sm:text-sm font-bold text-white">&lt; 2.0 SEC RFID</span>
              </div>
              <div>
                <span className="text-[10px] sm:text-[11px] text-zinc-500 uppercase block tracking-wider">POWER SOURCE</span>
                <span className="text-xs sm:text-sm font-bold text-white">100% SOLAR</span>
              </div>
            </div>
          </div>

          {/* Right Column: Isometric Architectural Centerpiece & Floating HUD */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-center justify-center mt-4 lg:mt-0">
            <div className="relative w-full max-w-xl aspect-[4/3] rounded-3xl bg-[#09090C]/90 border border-white/10 p-2 sm:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden group">
              
              {/* Technical Blueprint Linework Image */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#060606]">
                <Image
                  src="/assets/salford_hero_isometric_wireframe.jpg"
                  alt="Salford Intelligent Highway Ecosystem 3D Wireframe Hub"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[1.02] contrast-[1.08]"
                />

                {/* Subtle Gradient Fog on Edges */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060606]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#060606]/60 via-transparent to-transparent pointer-events-none" />

                {/* Live Interactive Telemetry Badges (Overlaid for dynamic responsiveness) */}
                
                {/* 1. Grid Load Badge */}
                <div className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-[#121216]/90 backdrop-blur-md border border-white/15 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 shadow-2xl pointer-events-none">
                  <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-white" />
                    <span>GRID LOAD:</span>
                  </div>
                  <div className="text-base sm:text-xl font-black text-white tracking-tight mt-0.5">
                    350 kW
                  </div>
                </div>

                {/* 2. Uptime & Status Badge */}
                <div className="absolute bottom-16 sm:bottom-20 left-4 sm:left-6 space-y-2 pointer-events-none">
                  <div className="bg-[#121216]/90 backdrop-blur-md border border-white/15 rounded-xl px-3 sm:px-4 py-2 shadow-2xl">
                    <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                      UPTIME:
                    </div>
                    <div className="text-sm sm:text-lg font-black text-white tracking-tight">
                      99.98%
                    </div>
                  </div>

                  <div className="bg-[#121216]/90 backdrop-blur-md border border-white/15 rounded-xl px-3 sm:px-4 py-1.5 shadow-2xl flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-white tracking-wider uppercase">
                      NH-66 ACTIVE
                    </span>
                  </div>
                </div>

                {/* 3. Corridor Route Schematic Minimap */}
                <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 bg-[#121216]/90 backdrop-blur-md border border-white/15 rounded-2xl p-2.5 sm:p-3 shadow-2xl w-32 sm:w-40 pointer-events-none">
                  <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400 mb-1.5">
                    <span className="flex items-center gap-1">
                      <Compass className="w-2.5 h-2.5 text-white" />
                      <span>CORRIDOR</span>
                    </span>
                    <span className="text-white font-bold">5 HUBS</span>
                  </div>
                  
                  {/* Vector Route Line */}
                  <svg viewBox="0 0 100 40" className="w-full h-8 stroke-white fill-none stroke-[2] stroke-linecap-round stroke-linejoin-round">
                    <path d="M 5,35 L 25,35 L 45,15 L 75,15 L 95,5" />
                    <circle cx="5" cy="35" r="2.5" className="fill-white" />
                    <circle cx="25" cy="35" r="2.5" className="fill-white" />
                    <circle cx="45" cy="15" r="3" className="fill-white animate-ping" />
                    <circle cx="45" cy="15" r="2.5" className="fill-white" />
                    <circle cx="75" cy="15" r="2.5" className="fill-white" />
                    <circle cx="95" cy="5" r="2.5" className="fill-white" />
                  </svg>
                </div>

              </div>

              {/* Corner Coordinate Crosshairs */}
              <span className="absolute top-2 left-2 text-[10px] font-mono text-zinc-600 select-none">+</span>
              <span className="absolute top-2 right-2 text-[10px] font-mono text-zinc-600 select-none">+</span>
              <span className="absolute bottom-2 left-2 text-[10px] font-mono text-zinc-600 select-none">+</span>
              <span className="absolute bottom-2 right-2 text-[10px] font-mono text-zinc-600 select-none">+</span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Minimal Telemetry Line */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full pt-4 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-zinc-400">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px]">
          <span className="text-white font-bold">● 4.0 ACRE STANDARDIZED CAMPUSES</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-300 font-bold">32 DC FAST CHARGING BAYS</span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400 font-bold">100% SOLAR POWERED</span>
        </div>

        <div className="text-zinc-400 text-[10px] sm:text-[11px] uppercase tracking-wider font-mono">
          NATIONAL HIGHWAY 66 KERALA GREENFIELD SPINE
        </div>
      </div>
    </section>
  );
}
