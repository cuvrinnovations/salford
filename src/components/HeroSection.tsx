'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Zap, Home } from 'lucide-react';
import WaveAnimation from '@/components/WaveAnimation';

export default function HeroSection() {
  const [activeDivision, setActiveDivision] = useState<'both' | 'highway' | 'modular'>('both');

  const scrollToContent = () => {
    const el = document.getElementById('initiatives');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[700px] bg-black text-white flex flex-col justify-between overflow-hidden select-none"
    >
      {/* ======================================================== */}
      {/* 1. FULLSCREEN BACKGROUND SINGLE IMAGE & ATMOSPHERE       */}
      {/* ======================================================== */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {/* Cinematic Background Imagery / Video with Blackex Darkness */}
        <Image
          src="/assets/twilight_campus.jpg"
          alt="Salford Architectural Campus"
          fill
          priority
          className="object-cover object-center grayscale contrast-125 brightness-[0.22] scale-105"
        />

        {/* Blackex Signature Vignettes */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />

        {/* Minimalist 1px Grid Hairline Matrix */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_40%,transparent_100%)] opacity-40" />
      </div>

      {/* ======================================================== */}
      {/* 2. SIGNATURE INTERACTIVE SINE WAVE CANVAS ANIMATION      */}
      {/* ======================================================== */}
      <WaveAnimation opacity={0.85} />

      {/* Top Spacer for Fixed Nav */}
      <div className="h-20 sm:h-24" />

      {/* ======================================================== */}
      {/* 3. HERO CENTER CONTENT (Blackex Typographic Staging)     */}
      {/* ======================================================== */}
      <div className="relative z-20 px-6 sm:px-12 md:px-16 max-w-6xl mx-auto w-full my-auto text-center flex flex-col items-center">
        
        {/* Subtle Category Tag with Wide Tracking */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 sm:mb-8 animate-in fade-in duration-700">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs text-neutral-300 tracking-[0.25em] uppercase">
            STATUTORY COOPERATIVE • REGD: MSCS/CR/1691/2026
          </span>
        </div>

        {/* Giant Blackex Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[0.98] sm:leading-[0.94] max-w-5xl">
          INFRASTRUCTURE &amp; <br />
          <span className="text-neutral-400 font-light">MODULAR LIVING.</span>
        </h1>

        {/* Clean, Refined Subtitle */}
        <p className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed tracking-wide">
          Salford is a statutory multi-state cooperative operating two revolutionary mega-projects: 
          autonomous 4-acre <strong>Highway Cities</strong> along NH-66 and precision factory-built <strong>Smart Modular Homes</strong>.
        </p>

        {/* Dual Flagship Project Triggers */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto">
          <a
            href="#highway"
            className="w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full bg-white hover:bg-neutral-200 text-black text-xs font-bold uppercase tracking-[0.15em] transition-all duration-200 shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-black stroke-[2.5]" />
            <span>01 // Highway City</span>
          </a>

          <a
            href="#modular"
            className="w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full bg-black/80 hover:bg-white/10 border border-white/30 hover:border-white text-white text-xs font-bold uppercase tracking-[0.15em] transition-all duration-200 backdrop-blur-md hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4 text-white stroke-[2]" />
            <span>02 // Modular Homes</span>
          </a>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 4. BLACKEX SIGNATURE SCROLL DOWN PULSE INDICATOR         */}
      {/* ======================================================== */}
      <div className="relative z-20 pb-8 sm:pb-12 flex flex-col items-center justify-center">
        <button
          onClick={scrollToContent}
          className="flex flex-col items-center gap-2.5 text-neutral-400 hover:text-white transition-colors group cursor-pointer"
        >
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-neutral-400 group-hover:text-white transition-colors">
            SCROLL TO EXPLORE
          </span>
          <div className="w-4 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-white animate-bounce" />
          </div>
        </button>
      </div>

    </section>
  );
}
