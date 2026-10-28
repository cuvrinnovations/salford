'use client';

import { useState } from 'react';
import WaveAnimation from './WaveAnimation';

export default function HeroSection() {
  const [bgMode, setBgMode] = useState<'original' | 'architectural'>('original');

  const bgImage =
    bgMode === 'original'
      ? '/assets/blackex_original_bg.jpg'
      : '/assets/twilight_campus.jpg';

  return (
    <div
      className="upper-page relative w-full h-screen min-h-[680px] overflow-hidden flex items-center justify-center bg-black"
      id="home"
    >
      {/* Exact Blackex Black & White Hero Background */}
      <div
        className="hero-bg absolute inset-0 z-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url('${bgImage}')`,
          filter:
            bgMode === 'original'
              ? 'grayscale(100%) contrast(1.1) brightness(0.85)'
              : 'grayscale(100%) contrast(1.2) brightness(0.7)',
        }}
      />
      {/* Exact Blackex Overlay Linear Gradient */}
      <div className="overlay-top-bottom-dark-85 absolute inset-0 z-0" />

      {/* Center Introduction Content */}
      <div className="relative z-20 introduction text-center max-w-4xl px-6">
        <div className="mb-4 inline-block">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#ff264a] border border-[#ff264a]/50 px-3 py-1 bg-black/60">
            MSCS / CR / 1691 / 2026 &bull; GOVT OF INDIA
          </span>
        </div>

        <h1 className="home-page-title font-montserrat text-5xl md:text-7xl lg:text-8xl font-black uppercase text-white tracking-tight mb-4">
          SALFORD <span>SOCIETY</span>
        </h1>

        <div className="relative w-full max-w-2xl mx-auto overflow-hidden py-2">
          <h2 className="home-page-subtitle font-raleway font-semibold text-[11px] md:text-[13px] tracking-[0.25em] uppercase text-white px-8">
            HIGHWAY CITY &bull; SMART MODULAR HOMES
          </h2>
        </div>
      </div>

      {/* Minimalist Visual Switcher Pill */}
      <div className="absolute top-24 right-6 z-30 hidden sm:flex items-center space-x-2 bg-black/70 border border-white/20 px-3 py-1.5 text-[9px] font-montserrat uppercase tracking-widest text-neutral-400">
        <span className="text-neutral-300">B&amp;W Visual:</span>
        <button
          onClick={() => setBgMode('original')}
          className={`px-2 py-0.5 transition-colors ${
            bgMode === 'original'
              ? 'text-[#ff264a] font-bold border-b border-[#ff264a]'
              : 'hover:text-white'
          }`}
        >
          Original Blackex
        </button>
        <span>|</span>
        <button
          onClick={() => setBgMode('architectural')}
          className={`px-2 py-0.5 transition-colors ${
            bgMode === 'architectural'
              ? 'text-[#ff264a] font-bold border-b border-[#ff264a]'
              : 'hover:text-white'
          }`}
        >
          Salford Arch
        </button>
      </div>

      {/* Signature Fluid Wave Canvas at Bottom */}
      <WaveAnimation />

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-indicator-wrapper">
          <div className="scroll-line" />
        </div>
      </div>
    </div>
  );
}
