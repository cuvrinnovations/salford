'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Menu,
  X,
  Zap,
  UtensilsCrossed,
  Briefcase,
  Bed,
  HeartHandshake,
  Trophy,
  MapPin,
  Compass,
  Smartphone,
  ShieldCheck,
  PhoneCall,
  ArrowUpRight,
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      {/* Floating Pill Container - Strict Modern Monochrome */}
      <div
        ref={dropdownRef}
        className="w-full max-w-6xl bg-[#09090C]/90 hover:bg-[#09090C]/95 backdrop-blur-xl border border-white/10 shadow-[0_16px_50px_rgba(0,0,0,0.8)] rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between pointer-events-auto transition-all duration-200 relative"
      >
        {/* Left: Brand Logo (Geometric White Icon + Bold Uppercase SALFORD) */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-black"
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

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-base sm:text-lg font-black tracking-tight text-white font-sans uppercase">
              SALFORD
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 border border-white/10 uppercase tracking-widest">
              NH-66
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation - Swiss Minimalist Uppercase */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8 text-[11px] xl:text-xs font-bold tracking-wider text-zinc-300 uppercase">
          
          {/* 1. Infrastructure */}
          <a
            href="#journey"
            className="hover:text-white transition-colors py-1 flex items-center gap-1"
          >
            <span>INFRASTRUCTURE</span>
          </a>

          {/* 2. EV Supergrid */}
          <a
            href="#features"
            className="hover:text-white transition-colors py-1 flex items-center gap-1"
          >
            <span>EV SUPERGRID</span>
          </a>

          {/* 3. Corridor Network Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('corridors')}
              className={`flex items-center gap-1 transition-colors py-1 hover:text-white ${
                activeDropdown === 'corridors' ? 'text-white' : 'text-zinc-300'
              }`}
            >
              <span>CORRIDOR NETWORK</span>
              <ChevronDown
                className={`w-3 h-3 text-zinc-400 transition-transform duration-200 ${
                  activeDropdown === 'corridors' ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {activeDropdown === 'corridors' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 rounded-2xl bg-[#0F0F13]/98 backdrop-blur-2xl border border-white/15 p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 grid grid-cols-1 gap-1 text-left normal-case">
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Kochi Expressway Gateway</span>
                    <span className="text-[11px] text-zinc-400 block">NH 66 • KM 430 (Edappally Bypass)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Thrissur Central Interchange</span>
                    <span className="text-[11px] text-zinc-400 block">NH 66 • KM 362 (Guruvayur Junction)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Kozhikode Malabar Hub</span>
                    <span className="text-[11px] text-zinc-400 block">NH 66 • KM 240 (Calicut Bypass)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Kannur Coastal Hub</span>
                    <span className="text-[11px] text-zinc-400 block">NH 66 • KM 145 (Coastal Corridor)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Trivandrum Capital Gateway</span>
                    <span className="text-[11px] text-zinc-400 block">NH 66 • KM 592 (Technopark Spine)</span>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* 4. Amenities Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('amenities')}
              className={`flex items-center gap-1 transition-colors py-1 hover:text-white ${
                activeDropdown === 'amenities' ? 'text-white' : 'text-zinc-300'
              }`}
            >
              <span>AMENITIES</span>
              <ChevronDown
                className={`w-3 h-3 text-zinc-400 transition-transform duration-200 ${
                  activeDropdown === 'amenities' ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {activeDropdown === 'amenities' && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 rounded-2xl bg-[#0F0F13]/98 backdrop-blur-2xl border border-white/15 p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 grid grid-cols-1 gap-1 text-left normal-case">
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Zap className="w-4 h-4 text-white mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">350kW Fast Charging</span>
                    <span className="text-[11px] text-zinc-400 block">Liquid-cooled ultra-fast DC bays</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <UtensilsCrossed className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Malabar Heritage Dining</span>
                    <span className="text-[11px] text-zinc-400 block">Authentic culinary food courts</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Briefcase className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Executive Boardrooms</span>
                    <span className="text-[11px] text-zinc-400 block">High-speed gigabit workstations</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Bed className="w-4 h-4 text-zinc-300 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Luxury Snooze Pods</span>
                    <span className="text-[11px] text-zinc-400 block">Acoustically soundproof rest suites</span>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* 5. Portal */}
          <a
            href="#governance"
            className="hover:text-white transition-colors py-1 flex items-center gap-1"
          >
            <span>PORTAL</span>
          </a>
        </nav>

        {/* Right: Stark White Pill Button 'LAUNCH APP' & Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Stark White High-Contrast LAUNCH APP Button */}
          <a
            href="#app"
            className="bg-white hover:bg-zinc-200 active:scale-95 text-black font-black text-xs uppercase tracking-wider px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-center transition-all duration-200 shadow-lg shadow-white/10 flex items-center gap-1.5 shrink-0"
          >
            <span>LAUNCH APP</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-1"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Expandable Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-3 rounded-3xl bg-[#09090C]/98 backdrop-blur-2xl border border-white/15 p-5 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden flex flex-col gap-4 text-sm font-semibold max-h-[calc(100vh-100px)] overflow-y-auto">
            <div className="space-y-1">
              <a
                href="#journey"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 text-white font-bold tracking-wider uppercase text-xs"
              >
                <span>INFRASTRUCTURE</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400" />
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 text-white font-bold tracking-wider uppercase text-xs"
              >
                <span>EV SUPERGRID</span>
                <Zap className="w-4 h-4 text-white" />
              </a>
              <a
                href="#corridors"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 text-white font-bold tracking-wider uppercase text-xs"
              >
                <span>CORRIDOR NETWORK</span>
                <MapPin className="w-4 h-4 text-zinc-400" />
              </a>
              <a
                href="#amenities"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 text-white font-bold tracking-wider uppercase text-xs"
              >
                <span>AMENITIES</span>
                <UtensilsCrossed className="w-4 h-4 text-zinc-400" />
              </a>
              <a
                href="#governance"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 text-white font-bold tracking-wider uppercase text-xs"
              >
                <span>PORTAL</span>
                <ShieldCheck className="w-4 h-4 text-zinc-400" />
              </a>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <a
                href="#app"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-full bg-white text-black font-black text-xs uppercase tracking-wider text-center shadow-lg"
              >
                LAUNCH NEXMILE APP
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
