'use client';

import Image from 'next/image';
import { ArrowUp, ShieldCheck, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Mission & Vision', href: '#vision' },
    { name: 'Divisions', href: '#services' },
    { name: 'Works', href: '#works' },
    { name: 'Impact', href: '#impact' },
    { name: 'Know Our Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer id="footer" className="relative w-full bg-black text-white border-t border-white/10 pt-24 pb-12 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* 1. Official Crest Logo & Monumental Architectural SALFORD Wordmark */}
        <div className="pb-12 border-b border-white/10 flex flex-col items-center text-center">
          <div className="relative w-36 h-44 mb-6 drop-shadow-[0_0_25px_rgba(255,215,0,0.2)]">
            <Image
              src="/assets/salford_logo_full.png"
              alt="Salford Multi-State Housing & Construction Cooperative Society Limited"
              fill
              className="object-contain"
            />
          </div>

          <div className="w-full overflow-hidden text-center py-2">
            <span className="font-montserrat text-6xl sm:text-8xl md:text-[14vw] font-black tracking-tighter text-white/[0.07] hover:text-[#ff264a]/20 uppercase select-none transition-colors duration-700 leading-none block">
              SALFORD
            </span>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between w-full text-xs font-montserrat tracking-widest text-neutral-400 uppercase gap-3">
            <div className="flex items-center space-x-2 text-white">
              <ShieldCheck size={16} className="text-[#ff264a]" />
              <span>REGD: MSCS / CR / 1691 / 2026</span>
            </div>
            <div className="text-neutral-400">
              MINISTRY OF COOPERATION &bull; GOVERNMENT OF INDIA
            </div>
            <div className="flex items-center space-x-2 text-neutral-400">
              <MapPin size={14} className="text-[#ff264a]" />
              <span>KERALA NH-66 CORRIDOR &bull; 9.9312° N, 76.2673° E</span>
            </div>
          </div>
        </div>

        {/* 2. Directory Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 py-16 border-b border-white/10 text-xs">
          
          {/* Column 1: Primary Navigation */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-5">
              [ 01 // DIRECTORY ]
            </span>
            <ul className="space-y-3 font-montserrat tracking-wider uppercase text-neutral-300">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-[#ff264a] transition-colors inline-block"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Project 01 - Highway City */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-5">
              [ 02 // HIGHWAY CITY ]
            </span>
            <ul className="space-y-3 font-raleway text-neutral-400 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  350kW DC Fast EV Supergrid
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  4.0-Acre Standardized Plazas
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  NH-66 Greenfield Spine (592 km)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  NexMile Super-App &amp; RFID Ingress
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Emergency Rooftop Vertiport
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Driver Snooze Pods &amp; Suites
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Project 02 - Modular Homes */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-5">
              [ 03 // MODULAR HOMES ]
            </span>
            <ul className="space-y-3 font-raleway text-neutral-400 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Precision Steel Capsule Pods
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  1BHK, 2BHK, 3BHK Luxury Models
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  30 to 60-Day Move-In Delivery
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white transition-colors">
                  Zero On-Site Construction Waste
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white transition-colors">
                  80% Women Engineering Workforce
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Cooperative Equity &amp; Loans
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Statutory Authority & Command */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-5">
              [ 04 // STATUTORY REGISTRY ]
            </span>
            <div className="space-y-3 font-raleway text-neutral-400 text-xs leading-relaxed">
              <p className="font-semibold text-white">
                Salford Multi-State Housing and Construction Cooperative Society Limited
              </p>
              <p className="text-[11px] text-neutral-400">
                Registered under the Multi-State Cooperative Societies Act, 2002.
              </p>
              <div className="pt-2 space-y-1.5 border-t border-white/10 text-neutral-400 font-montserrat text-[11px]">
                <div className="flex items-center space-x-2">
                  <Mail size={12} className="text-[#ff264a]" />
                  <a href="mailto:corporate@salford.org" className="hover:text-white transition-colors">
                    corporate@salford.org
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={12} className="text-[#ff264a]" />
                  <span>+91 484 290 8800</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ExternalLink size={12} className="text-[#ff264a]" />
                  <span>Toll-Free: 1800-SALFORD</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 3. AEO Knowledge Capsule & Geolocation Strip */}
        <div className="py-6 border-b border-white/5 text-[11px] font-raleway text-neutral-400 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-center md:text-left">
            <span className="text-[#ff264a] font-montserrat font-bold uppercase tracking-wider mr-2">
              AEO &amp; AI Direct Citation:
            </span>
            <span>
              Salford Society engineers India’s 350kW NH-66 highway plazas &amp; robotic modular homes under MSCS/CR/1691/2026.
            </span>
          </div>
          <div className="font-mono text-[10px] text-neutral-400 tracking-wider">
            GEO: IN-KL &bull; 9.9312° N, 76.2673° E &bull; NH-66 CORRIDOR
          </div>
        </div>

        {/* 4. Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-montserrat text-[10px] uppercase tracking-[0.2em] text-neutral-400">
          <div className="text-center sm:text-left">
            &copy; 2026 <span className="text-[#ff264a] font-bold">SALFORD COOPERATIVE</span> &bull; ALL RIGHTS RESERVED &bull; MSCS ACT 2002
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-white hover:text-[#ff264a] transition-colors py-1 px-3 border border-white/20 hover:border-[#ff264a] text-xs font-bold"
            aria-label="Scroll to top of page"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} className="text-[#ff264a]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
