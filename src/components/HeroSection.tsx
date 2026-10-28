'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Zap, Layers } from 'lucide-react';
import HeroSketchAnimation from '@/components/HeroSketchAnimation';

export default function HeroSection() {
  const [viewMode, setViewMode] = useState<'sketch' | 'render'>('sketch');

  return (
    <section
      id="infrastructure"
      className="relative w-full min-h-[92vh] bg-black text-white flex flex-col justify-between pt-28 sm:pt-36 pb-10 sm:pb-16 overflow-hidden select-none"
    >
      {/* Subtle Hairline Background Grid & Muted Monochrome Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Semi-Truck Cinematic Highway Silhouette */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/assets/twilight_campus.jpg"
          className="w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.16] opacity-40"
        >
          <source src="/assets/Semi-truck_driving_on_highway_1080p_20261024054750.mp4" type="video/mp4" />
          <source src="/assets/hero_semi_truck.mp4" type="video/mp4" />
        </video>

        {/* Minimal 1px Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_50%,transparent_100%)]" />
      </div>

      {/* Main Two-Column Hero Container */}
      <div className="relative z-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto w-full my-auto py-6 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Column: Bold Swiss Typographic Statement */}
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
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-wider transition-all duration-150 flex items-center justify-center gap-2"
              >
                <span>Explore Amenities</span>
                <ArrowUpRight className="w-4 h-4 text-black stroke-[2.5]" />
              </a>

              <a
                href="#network"
                className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-transparent hover:bg-[#141414] border border-[#333333] hover:border-white text-white text-xs font-bold uppercase tracking-wider transition-all duration-150"
              >
                View Corridor Network
              </a>
            </div>

            {/* Mode Switcher Pill */}
            <div className="mt-8 flex items-center gap-2 text-[11px] font-mono text-neutral-400">
              <span className="text-neutral-500 uppercase tracking-wider">CENTERPIECE:</span>
              <div className="inline-flex p-1 rounded-full bg-[#111111] border border-[#242424]">
                <button
                  onClick={() => setViewMode('sketch')}
                  className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase transition-colors ${
                    viewMode === 'sketch' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  LIVE CAD SKETCH
                </button>
                <button
                  onClick={() => setViewMode('render')}
                  className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase transition-colors ${
                    viewMode === 'render' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  3D BLUEPRINT
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Architectural CAD Sketch or 3D Blueprint */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {viewMode === 'sketch' ? (
              <HeroSketchAnimation />
            ) : (
              <div className="relative w-full aspect-[16/11] sm:aspect-[4/3] rounded-3xl bg-[#0A0A0A] border border-[#222222] p-2 sm:p-3 overflow-hidden shadow-2xl">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black">
                  <Image
                    src="/assets/salford_hero_isometric_wireframe.jpg"
                    alt="Salford 3D Architectural Wireframe Hub"
                    fill
                    priority
                    className="object-cover object-center brightness-105 contrast-110"
                  />

                  {/* Live Minimalist HUD Badges */}
                  <div className="absolute top-4 left-4 bg-[#111111]/95 border border-[#2A2A2A] rounded-xl px-3.5 py-2">
                    <div className="text-[9px] font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="w-3 h-3 text-white" />
                      <span>GRID LOAD</span>
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-0.5 font-mono">
                      350 kW DC
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 space-y-1.5">
                    <div className="bg-[#111111]/95 border border-[#2A2A2A] rounded-xl px-3.5 py-1.5">
                      <span className="text-[9px] font-mono text-neutral-400 uppercase block tracking-wider">UPTIME</span>
                      <span className="text-xs sm:text-sm font-bold text-white font-mono">99.98%</span>
                    </div>

                    <div className="bg-[#111111]/95 border border-[#2A2A2A] rounded-xl px-3 py-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      <span className="text-[10px] font-mono text-white uppercase tracking-wider font-bold">NH-66 ACTIVE</span>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>

        </div>
      </div>

    </section>
  );
}
