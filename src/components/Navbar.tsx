'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Zap, Home } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none">
      {/* Floating Minimalist Capsule Container */}
      <div className="w-full max-w-5xl bg-[#0A0A0A]/95 backdrop-blur-xl border border-[#222222] shadow-[0_12px_40px_rgba(0,0,0,0.8)] rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between pointer-events-auto transition-all duration-200">
        
        {/* Brand Logo: Clean Monochromatic Geometric Icon + Bold Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center group-hover:bg-neutral-200 transition-colors">
            <svg
              className="w-4 h-4 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-white font-sans uppercase">
              SALFORD
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono text-neutral-400 px-2 py-0.5 rounded-full bg-[#181818] border border-[#2A2A2A] uppercase tracking-wider">
              MSCS COOPERATIVE
            </span>
          </div>
        </Link>

        {/* Center: Clean Minimal Navigation Links for Both Projects */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-semibold tracking-wider text-neutral-400 uppercase">
          <a href="#highway" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span className="text-[10px] text-neutral-600 font-mono">01</span>
            <span>Highway City</span>
          </a>
          <a href="#modular" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span className="text-[10px] text-neutral-600 font-mono">02</span>
            <span>Modular Homes</span>
          </a>
          <a href="#impact" className="hover:text-white transition-colors">
            Women Workforce
          </a>
          <a href="#charter" className="hover:text-white transition-colors">
            Charter
          </a>
        </nav>

        {/* Right Action: High-Contrast Solid White Button */}
        <div className="flex items-center gap-3">
          <a
            href="#modular"
            className="bg-white hover:bg-neutral-200 active:scale-95 text-black font-bold text-xs uppercase tracking-wider px-4 sm:px-5 py-2 rounded-full transition-all duration-150 flex items-center gap-1.5 shrink-0"
          >
            <span>Explore Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-[#181818] hover:bg-[#222222] text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Flyout Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-3 rounded-2xl bg-[#0D0D0D] border border-[#222222] p-5 shadow-2xl md:hidden flex flex-col gap-4 text-xs font-semibold uppercase tracking-wider">
            <a
              href="#highway"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg text-neutral-300 hover:text-white hover:bg-[#181818] flex items-center justify-between"
            >
              <span>01 // Highway City</span>
              <Zap className="w-4 h-4 text-neutral-400" />
            </a>
            <a
              href="#modular"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg text-neutral-300 hover:text-white hover:bg-[#181818] flex items-center justify-between"
            >
              <span>02 // Smart Modular Homes</span>
              <Home className="w-4 h-4 text-neutral-400" />
            </a>
            <a
              href="#impact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg text-neutral-300 hover:text-white hover:bg-[#181818]"
            >
              Women Workforce
            </a>
            <a
              href="#charter"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg text-neutral-300 hover:text-white hover:bg-[#181818]"
            >
              Cooperative Charter
            </a>
          </div>
        )}

      </div>
    </header>
  );
}
