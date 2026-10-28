'use client';

import { useState } from 'react';
import { ArrowUpRight, Zap, Home } from 'lucide-react';
import HeroSketchAnimation from '@/components/HeroSketchAnimation';
import ModularHomeSketchAnimation from '@/components/ModularHomeSketchAnimation';

export default function HeroSection() {
  const [activeProject, setActiveProject] = useState<'highway' | 'modular'>('highway');

  return (
    <section
      id="hero"
      className="relative w-full min-h-[94vh] bg-black text-white flex flex-col justify-between pt-28 sm:pt-36 pb-8 sm:pb-12 overflow-hidden select-none"
    >
      {/* Background Subtle Hairline Grid */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Grayscale Ambient Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/twilight_campus.jpg"
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.14] opacity-35"
        >
          <source src="/assets/Semi-truck_driving_on_highway_1080p_20261024054750.mp4" type="video/mp4" />
          <source src="/assets/hero_semi_truck.mp4" type="video/mp4" />
        </video>

        {/* Minimal 1px Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,#000_50%,transparent_100%)]" />
      </div>

      {/* Main Two-Column Editorial Hero Container */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full my-auto py-6 sm:py-10">
        
        {/* Project Selector Pills at Top */}
        <div className="flex items-center gap-2 mb-6 sm:mb-8">
          <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#222222]">
            <button
              onClick={() => setActiveProject('highway')}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase transition-all duration-150 ${
                activeProject === 'highway'
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>PROJECT 01 // HIGHWAY CITY</span>
            </button>

            <button
              onClick={() => setActiveProject('modular')}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase transition-all duration-150 ${
                activeProject === 'modular'
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>PROJECT 02 // MODULAR HOMES</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Bold Editorial Typography based on active project */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Minimalist Monospace Authority Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[10px] sm:text-xs font-mono text-neutral-400 w-fit mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="tracking-widest uppercase">
                {activeProject === 'highway'
                  ? 'NH-66 CORRIDOR • ALL SYSTEMS ONLINE'
                  : 'KERALA MODEL • TRADITIONAL MEETS MODULAR'}
              </span>
            </div>

            {/* Editorial Heading */}
            {activeProject === 'highway' ? (
              <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight text-white uppercase leading-[0.96] animate-in fade-in duration-300">
                INTELLIGENT<br />
                HIGHWAY<br />
                ECOSYSTEM
              </h1>
            ) : (
              <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tight text-white uppercase leading-[0.96] animate-in fade-in duration-300">
                SMART<br />
                MODULAR<br />
                HOMES
              </h1>
            )}

            {/* Concise Value Proposition */}
            <p className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg text-neutral-400 max-w-lg font-normal leading-relaxed">
              {activeProject === 'highway'
                ? 'Standardizing 350kW liquid-cooled EV supergrids, executive corporate suites, and premium wayside transit hubs across National Highway 66.'
                : 'Precision-engineered steel capsule homes delivered in 30–60 days. Built with zero factory waste and an 80% women manufacturing workforce.'}
            </p>

            {/* Action Buttons: Solid High-Contrast Styling */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={activeProject === 'highway' ? '#highway' : '#modular'}
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-wider transition-all duration-150 flex items-center justify-center gap-2 shadow-xl shadow-white/5 hover:scale-[1.02] active:scale-95"
              >
                <span>{activeProject === 'highway' ? 'Explore Highway Hubs' : 'Explore Modular Homes'}</span>
                <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
              </a>

              <a
                href={activeProject === 'highway' ? '#network' : '#impact'}
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-black/60 hover:bg-white/10 border border-[#333333] hover:border-white text-white text-xs font-bold uppercase tracking-wider transition-all duration-150 backdrop-blur-sm hover:scale-[1.02] active:scale-95"
              >
                {activeProject === 'highway' ? 'View Corridor Map' : 'Our Women Workforce'}
              </a>
            </div>

            {/* Monospace Quick Specs */}
            <div className="mt-10 sm:mt-12 pt-6 border-t border-[#1C1C1C] grid grid-cols-3 gap-4 font-mono text-xs">
              {activeProject === 'highway' ? (
                <>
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
                </>
              ) : (
                <>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase block tracking-wider">BUILD TIME</span>
                    <span className="font-bold text-white text-sm">30–60 DAYS</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase block tracking-wider">STRUCTURE</span>
                    <span className="font-bold text-white text-sm">STEEL FRAME</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase block tracking-wider">WORKFORCE</span>
                    <span className="font-bold text-white text-sm">80% WOMEN</span>
                  </div>
                </>
              )}
            </div>

          </div>

          {/* Right Column: Seamless Animated Architectural Sketch */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {activeProject === 'highway' ? (
              <HeroSketchAnimation />
            ) : (
              <ModularHomeSketchAnimation />
            )}
          </div>

        </div>
      </div>

      {/* Bottom Minimalist Authority Strip */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full pt-4 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-neutral-500">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px]">
          <span className="text-white font-bold">SALFORD MULTI-STATE HOUSING &amp; CONSTRUCTION COOPERATIVE</span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-300 font-bold">REG: MSCS/CR/1691/2026</span>
          <span className="text-neutral-700">|</span>
          <span className="text-neutral-400 font-bold">GOVT. OF INDIA</span>
        </div>

        <div className="text-neutral-500 text-[10px] sm:text-[11px] uppercase tracking-wider font-mono">
          TWO FLAGSHIP DIVISIONS • BUILDING TRUST
        </div>
      </div>

    </section>
  );
}
