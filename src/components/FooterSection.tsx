'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-black text-white border-t border-[#1F1F1F] pt-16 sm:pt-24 pb-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        
        {/* Giant Monochromatic Architectural Wordmark */}
        <div className="pb-12 sm:pb-16 border-b border-[#1F1F1F]">
          <span className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-neutral-800 uppercase block select-none">
            SALFORD
          </span>
        </div>

        {/* 4-Column Directory Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-[#1F1F1F] text-xs font-mono">
          
          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ INFRASTRUCTURE ]
            </span>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#amenities" className="hover:text-white transition-colors">350kW EV Supergrid</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors">Executive Boardrooms</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors">Luxury Snooze Pods</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors">Malabar Food Court</a></li>
              <li><a href="#amenities" className="hover:text-white transition-colors">Rooftop Vertiport</a></li>
            </ul>
          </div>

          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ CORRIDOR NETWORK ]
            </span>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#network" className="hover:text-white transition-colors">Kochi Gateway (KM 430)</a></li>
              <li><a href="#network" className="hover:text-white transition-colors">Thrissur Hub (KM 362)</a></li>
              <li><a href="#network" className="hover:text-white transition-colors">Kozhikode Malabar (KM 240)</a></li>
              <li><a href="#network" className="hover:text-white transition-colors">Kannur Coastal (KM 145)</a></li>
              <li><a href="#network" className="hover:text-white transition-colors">Trivandrum Terminal (KM 592)</a></li>
            </ul>
          </div>

          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ NEXMILE ECOSYSTEM ]
            </span>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#app" className="hover:text-white transition-colors">Bay Pre-Booking</a></li>
              <li><a href="#app" className="hover:text-white transition-colors">RFID FastTag Ingress</a></li>
              <li><a href="#app" className="hover:text-white transition-colors">Highway Meal Orders</a></li>
              <li><a href="#app" className="hover:text-white transition-colors">24/7 Roadside SOS</a></li>
            </ul>
          </div>

          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ STATUTORY AUTHORITY ]
            </span>
            <p className="text-neutral-400 leading-relaxed font-sans text-xs">
              Salford Future Highway City Multi-State Cooperative Society Ltd. operates under statutory authority of the Ministry of Cooperation, Government of India.
            </p>
            <span className="inline-block mt-3 text-[10px] font-mono text-neutral-300 bg-[#141414] border border-[#262626] px-2 py-1 rounded">
              MSCS/CR/1691/2026
            </span>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © 2026 SALFORD FUTURE HIGHWAY CITY. ALL RIGHTS RESERVED.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
