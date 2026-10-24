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
      {/* Floating Pill Container */}
      <div
        ref={dropdownRef}
        className="w-full max-w-6xl bg-[#4A474D]/85 hover:bg-[#4A474D]/95 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.5)] rounded-2xl px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between pointer-events-auto transition-all duration-200 relative"
      >
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#0F172A]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19L12 5L20 19" />
              <path d="M12 12V19" strokeDasharray="2 2" />
            </svg>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-base sm:text-lg font-black tracking-tight text-white font-sans">
              Salford
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/10 text-orange-300 border border-white/10 uppercase tracking-wider">
              Future Highway City
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation with Highway-Relevant Dropdowns */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-semibold text-slate-200">
          {/* 1. Amenities Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('amenities')}
              className={`flex items-center gap-1 transition-colors py-1 hover:text-white ${
                activeDropdown === 'amenities' ? 'text-white' : 'text-slate-200'
              }`}
            >
              <span>Amenities</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-300 transition-transform duration-200 ${
                  activeDropdown === 'amenities' ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {activeDropdown === 'amenities' && (
              <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl bg-[#1A1C23]/98 backdrop-blur-2xl border border-white/15 p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 grid grid-cols-1 gap-1">
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Zap className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">350kW Fast Charging</span>
                    <span className="text-[11px] text-slate-400 block">Liquid-cooled ultra-fast DC bays</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <UtensilsCrossed className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Malabar Heritage Dining</span>
                    <span className="text-[11px] text-slate-400 block">Authentic culinary food courts</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Briefcase className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Executive Boardrooms</span>
                    <span className="text-[11px] text-slate-400 block">Quiet co-working & business pods</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Bed className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Luxury Snooze Suites</span>
                    <span className="text-[11px] text-slate-400 block">Rest quarters & transit stay</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <HeartHandshake className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Commercial Driver Care</span>
                    <span className="text-[11px] text-slate-400 block">Free air-conditioned rest quarters</span>
                  </div>
                </a>
                <a
                  href="#amenities"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Trophy className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Recreation & Wellness</span>
                    <span className="text-[11px] text-slate-400 block">Table tennis, billiards & pool</span>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* 2. Corridor Hubs Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('corridors')}
              className={`flex items-center gap-1 transition-colors py-1 hover:text-white ${
                activeDropdown === 'corridors' ? 'text-white' : 'text-slate-200'
              }`}
            >
              <span>Corridor Hubs</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-300 transition-transform duration-200 ${
                  activeDropdown === 'corridors' ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {activeDropdown === 'corridors' && (
              <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl bg-[#1A1C23]/98 backdrop-blur-2xl border border-white/15 p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 grid grid-cols-1 gap-1">
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Kochi Expressway Gateway</span>
                    <span className="text-[11px] text-slate-400 block">NH 66 • KM 430 (Edappally Bypass)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Thrissur Central Interchange</span>
                    <span className="text-[11px] text-slate-400 block">NH 66 • KM 362 (Guruvayur Junction)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Kozhikode Malabar Hub</span>
                    <span className="text-[11px] text-slate-400 block">NH 66 • KM 240 (Calicut Bypass)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Kannur Coastal Hub</span>
                    <span className="text-[11px] text-slate-400 block">NH 66 • KM 145 (Coastal Corridor)</span>
                  </div>
                </a>
                <a
                  href="#corridors"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Trivandrum Capital Gateway</span>
                    <span className="text-[11px] text-slate-400 block">NH 66 • KM 592 (Technopark Spine)</span>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* 3. Highway Journey */}
          <a
            href="#journey"
            className="hover:text-white transition-colors py-1 flex items-center gap-1.5"
          >
            <span>Highway Journey</span>
          </a>

          {/* 4. NexMile App Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('app')}
              className={`flex items-center gap-1 transition-colors py-1 hover:text-white ${
                activeDropdown === 'app' ? 'text-white' : 'text-slate-200'
              }`}
            >
              <span>NexMile App</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-300 transition-transform duration-200 ${
                  activeDropdown === 'app' ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {activeDropdown === 'app' && (
              <div className="absolute top-full left-0 mt-3 w-80 rounded-2xl bg-[#1A1C23]/98 backdrop-blur-2xl border border-white/15 p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 grid grid-cols-1 gap-1">
                <a
                  href="#app"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Smartphone className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Live Bay Pre-Booking</span>
                    <span className="text-[11px] text-slate-400 block">Reserve 350kW DC chargers in advance</span>
                  </div>
                </a>
                <a
                  href="#app"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <UtensilsCrossed className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">Highway Meal Pre-Order</span>
                    <span className="text-[11px] text-slate-400 block">Hot food ready as you pull into parking</span>
                  </div>
                </a>
                <a
                  href="#app"
                  onClick={() => setActiveDropdown(null)}
                  className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <Zap className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-white block">FastTag RFID Ingress</span>
                    <span className="text-[11px] text-slate-400 block">Sub-2s seamless barrier clearance</span>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* 5. Society Trust */}
          <a
            href="#governance"
            className="hover:text-white transition-colors py-1 flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Society Trust</span>
          </a>
        </nav>

        {/* Right: 3 Highway-Appropriate Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Button 1: Bright Lime EXPLORE AMENITIES */}
          <a
            href="#amenities"
            className="bg-[#CCFF00] hover:bg-[#B5E600] active:scale-95 text-black font-black text-[9px] sm:text-[10px] uppercase tracking-wider px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-center leading-[1.1] transition-all shadow-md flex flex-col items-center justify-center shrink-0"
          >
            <span>EXPLORE</span>
            <span>AMENITIES</span>
          </a>

          {/* Button 2: Crisp White RESERVE EV BAY */}
          <a
            href="#amenities"
            className="bg-white hover:bg-slate-100 active:scale-95 text-[#0F172A] font-black text-[9px] sm:text-[10px] uppercase tracking-wider px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-center leading-[1.1] transition-all shadow-md flex flex-col items-center justify-center shrink-0"
          >
            <span>RESERVE</span>
            <span>EV BAY</span>
          </a>

          {/* Button 3: Light Gray CONTACT US */}
          <a
            href="tel:18004257253"
            className="hidden sm:flex bg-[#DCE1E5] hover:bg-[#CFD5DA] active:scale-95 text-[#0F172A] font-black text-[9px] sm:text-[10px] uppercase tracking-wider px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-center leading-[1.1] transition-all shadow-md flex-col items-center justify-center shrink-0"
          >
            <span>CONTACT</span>
            <span>US</span>
          </a>

          {/* Mobile Menu Button (Hamburger) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors ml-1"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Expandable Drawer */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-3 rounded-2xl bg-[#1A1C23]/98 backdrop-blur-2xl border border-white/15 p-5 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden flex flex-col gap-4 text-sm font-semibold max-h-[calc(100vh-100px)] overflow-y-auto">
            <div className="space-y-1">
              <a
                href="#amenities"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-white"
              >
                <span>Amenities (350kW Charging, Dining, Stay)</span>
                <Zap className="w-4 h-4 text-orange-400" />
              </a>
              <a
                href="#corridors"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-white"
              >
                <span>Corridor Hubs (NH 66 Kerala Network)</span>
                <MapPin className="w-4 h-4 text-emerald-400" />
              </a>
              <a
                href="#journey"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-white"
              >
                <span>Highway Journey Experience</span>
                <Compass className="w-4 h-4 text-cyan-400" />
              </a>
              <a
                href="#app"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-white"
              >
                <span>NexMile App (Live Booking & FastTag)</span>
                <Smartphone className="w-4 h-4 text-orange-400" />
              </a>
              <a
                href="#governance"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-white"
              >
                <span>Society Trust (Govt. Reg: MSCS/CR/1691/2026)</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </a>
            </div>

            {/* Mobile Actions in Drawer */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
              <a
                href="#amenities"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#CCFF00] text-black font-black text-xs uppercase tracking-wider py-3 rounded-xl text-center"
              >
                Explore Amenities
              </a>
              <a
                href="#amenities"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-white text-[#0F172A] font-black text-xs uppercase tracking-wider py-3 rounded-xl text-center"
              >
                Reserve EV Bay
              </a>
              <a
                href="tel:18004257253"
                className="col-span-2 bg-[#DCE1E5] text-[#0F172A] font-black text-xs uppercase tracking-wider py-3 rounded-xl text-center flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Contact Us: 1800-425-SALFORD</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
