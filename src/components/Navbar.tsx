'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Zap, Home } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-[#1A1A1A] py-3 sm:py-4 shadow-2xl'
          : 'bg-transparent py-5 sm:py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        
        {/* Brand Logo: Minimalist Blackex Typography */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center group-hover:scale-105 transition-transform">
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

          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-black tracking-[0.2em] text-white uppercase leading-tight font-sans">
              SALFORD
            </span>
            <span className="text-[8px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
              COOPERATIVE SOCIETY
            </span>
          </div>
        </Link>

        {/* Center: Clean Spaced Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] text-neutral-300 uppercase">
          <a
            href="#highway"
            className="hover:text-white transition-colors flex items-center gap-1.5 py-1"
          >
            <span className="text-[9px] text-neutral-500 font-mono">01</span>
            <span>Highway City</span>
          </a>
          <a
            href="#modular"
            className="hover:text-white transition-colors flex items-center gap-1.5 py-1"
          >
            <span className="text-[9px] text-neutral-500 font-mono">02</span>
            <span>Modular Homes</span>
          </a>
          <a
            href="#impact"
            className="hover:text-white transition-colors py-1"
          >
            <span>Women Workforce</span>
          </a>
          <a
            href="#charter"
            className="hover:text-white transition-colors py-1"
          >
            <span>Charter</span>
          </a>
        </nav>

        {/* Right CTA Button & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#modular"
            className="hidden sm:flex px-5 py-2 rounded-full bg-white hover:bg-neutral-200 text-black text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-150 items-center gap-1.5 shadow-lg hover:scale-105 active:scale-95"
          >
            <span>Explore Projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0B0B0B] border-b border-[#222222] p-6 shadow-2xl lg:hidden flex flex-col gap-4 text-xs font-bold tracking-[0.2em] uppercase">
          <a
            href="#highway"
            onClick={() => setMobileMenuOpen(false)}
            className="p-3 rounded-xl hover:bg-white/5 text-neutral-200 hover:text-white flex items-center justify-between"
          >
            <span>01 // Highway City</span>
            <Zap className="w-4 h-4 text-neutral-400" />
          </a>
          <a
            href="#modular"
            onClick={() => setMobileMenuOpen(false)}
            className="p-3 rounded-xl hover:bg-white/5 text-neutral-200 hover:text-white flex items-center justify-between"
          >
            <span>02 // Modular Homes</span>
            <Home className="w-4 h-4 text-neutral-400" />
          </a>
          <a
            href="#impact"
            onClick={() => setMobileMenuOpen(false)}
            className="p-3 rounded-xl hover:bg-white/5 text-neutral-200 hover:text-white"
          >
            Women Workforce
          </a>
          <a
            href="#charter"
            onClick={() => setMobileMenuOpen(false)}
            className="p-3 rounded-xl hover:bg-white/5 text-neutral-200 hover:text-white"
          >
            Statutory Charter
          </a>
        </div>
      )}
    </header>
  );
}
