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
        <div className="pb-12 sm:pb-16 border-b border-[#1F1F1F] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-neutral-800 uppercase block select-none leading-none">
              SALFORD
            </span>
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest mt-2 block">
              MULTI-STATE HOUSING AND CONSTRUCTION COOPERATIVE SOCIETY LIMITED
            </span>
          </div>

          <div className="font-mono text-xs text-neutral-500">
            <span className="text-white font-bold block mb-1">REGD: MSCS/CR/1691/2026</span>
            <span>MINISTRY OF COOPERATION • GOVT. OF INDIA</span>
          </div>
        </div>

        {/* 4-Column Directory Grid for Both Projects */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-[#1F1F1F] text-xs font-mono">
          
          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ 01 // HIGHWAY CITY ]
            </span>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#highway" className="hover:text-white transition-colors">350kW EV Supergrid</a></li>
              <li><a href="#highway" className="hover:text-white transition-colors">4-Acre Standardized Plazas</a></li>
              <li><a href="#network" className="hover:text-white transition-colors">NH-66 Greenfield Corridor</a></li>
              <li><a href="#app" className="hover:text-white transition-colors">NexMile App &amp; RFID Ingress</a></li>
              <li><a href="#highway" className="hover:text-white transition-colors">Rooftop Vertiport</a></li>
            </ul>
          </div>

          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ 02 // MODULAR HOMES ]
            </span>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#modular" className="hover:text-white transition-colors">Capsule Pod Villas</a></li>
              <li><a href="#modular" className="hover:text-white transition-colors">1BHK, 2BHK, 3BHK Models</a></li>
              <li><a href="#modular" className="hover:text-white transition-colors">30–60 Day Move-In</a></li>
              <li><a href="#modular" className="hover:text-white transition-colors">Zero-Waste Indoor Factory</a></li>
              <li><a href="#modular" className="hover:text-white transition-colors">Cooperative Loan Assistance</a></li>
            </ul>
          </div>

          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ WOMEN WORKFORCE ]
            </span>
            <ul className="space-y-2.5 text-neutral-400">
              <li><a href="#impact" className="hover:text-white transition-colors">80% Women Production Line</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">Certified Technical Skilling</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">Dignified Indoor Workplace</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">5,000 Jobs by 2035 Target</a></li>
            </ul>
          </div>

          <div>
            <span className="text-neutral-500 uppercase tracking-widest block mb-4">
              [ COOPERATIVE CHARTER ]
            </span>
            <p className="text-neutral-400 leading-relaxed font-sans text-xs">
              Salford builds trust through cooperative ownership, transparent multi-state governance, and advanced sustainable construction technology.
            </p>
            <span className="inline-block mt-3 text-[10px] font-mono text-white bg-[#141414] border border-[#262626] px-2.5 py-1 rounded">
              MSCS/CR/1691/2026
            </span>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © 2026 SALFORD MULTI-STATE HOUSING &amp; CONSTRUCTION COOPERATIVE SOCIETY LIMITED.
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
