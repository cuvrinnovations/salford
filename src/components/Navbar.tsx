'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Zap, Navigation, PhoneCall, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          ? 'bg-[#080A12]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-nex-gradient flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform duration-300">
            <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="none">
              <polygon points="50,5 90,27 90,73 50,95 10,73 10,27" stroke="white" strokeWidth="6" fill="none" />
              <path d="M70,30 C50,20 30,35 50,50 C70,65 50,80 30,70" stroke="white" strokeWidth="8" strokeLinecap="round" fill="none" />
              <circle cx="50" cy="50" r="5" fill="#FF9F1C" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">SALFORD</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-400 border border-orange-500/30 uppercase tracking-widest">
                FUTURE CITY
              </span>
            </div>
            <p className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              NH 66 Kerala Greenfield Corridor
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#journey" className="hover:text-orange-400 transition-colors">
            Highway Journey
          </a>
          <a href="#campus" className="hover:text-orange-400 transition-colors">
            The Campus
          </a>
          <a href="#amenities" className="hover:text-orange-400 transition-colors">
            Amenities
          </a>
          <a href="#corridor" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
            <span>Corridor Hubs</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          </a>
          <a href="#app" className="hover:text-orange-400 transition-colors">
            NexMile App
          </a>
          <a href="#governance" className="hover:text-orange-400 transition-colors">
            Society Trust
          </a>
        </nav>

        {/* Quick CTA Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:1800123456"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-[#141826] border border-slate-800 hover:border-slate-700 transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5 text-orange-400" />
            <span>24/7 SOS</span>
          </a>
          <a
            href="#app"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-nex-gradient shadow-lg shadow-orange-500/25 hover:brightness-110 active:scale-95 transition-all"
          >
            <Zap className="w-4 h-4 text-white fill-white" />
            <span>Reserve EV Bay</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-[#141826] border border-slate-800 text-slate-300 hover:text-white"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0D16]/95 backdrop-blur-2xl border-b border-slate-800 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-3 text-sm font-semibold text-slate-200">
            <a
              href="#journey"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-800/60 hover:text-orange-400"
            >
              Highway Journey
            </a>
            <a
              href="#campus"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-800/60 hover:text-orange-400"
            >
              The 4-Acre Campus
            </a>
            <a
              href="#amenities"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-800/60 hover:text-orange-400"
            >
              Wayside Amenities
            </a>
            <a
              href="#corridor"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-800/60 hover:text-orange-400 flex items-center justify-between"
            >
              <span>5 Corridor Hubs</span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono">
                NH 66 LIVE
              </span>
            </a>
            <a
              href="#app"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-slate-800/60 hover:text-orange-400"
            >
              NexMile Mobile App
            </a>
            <a
              href="#governance"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-orange-400"
            >
              Cooperative Society Trust
            </a>
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href="#app"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider text-white bg-nex-gradient shadow-md shadow-orange-500/30"
            >
              Reserve Charger Bay
            </a>
            <a
              href="tel:1800123456"
              className="w-full py-2.5 rounded-xl text-center text-xs font-semibold text-slate-300 bg-[#161B2B] border border-slate-800"
            >
              Highway SOS: 1800-SALFORD
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
