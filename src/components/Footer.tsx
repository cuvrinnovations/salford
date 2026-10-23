'use client';

import { ShieldCheck, PhoneCall, Mail, MapPin, Zap, ArrowUp, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#040508] border-t border-white/10 text-slate-400 text-sm overflow-hidden pt-20 pb-12">
      
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Emergency Strip */}
        <div className="mb-16 p-6 rounded-3xl bg-gradient-to-r from-[#111624] via-[#0E1320] to-[#111624] border border-orange-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center shrink-0">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase text-orange-400 tracking-wider font-semibold">
                24/7 NH 66 Corridor Emergency SOS & Tow Assistance
              </p>
              <h4 className="text-lg sm:text-xl font-extrabold text-white">
                Toll-Free Highway Helpline: 1800-425-SALFORD (7253)
              </h4>
            </div>
          </div>

          <a
            href="tel:18004257253"
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-xs uppercase tracking-wider transition-all shrink-0 shadow-lg shadow-orange-500/20"
          >
            Call Highway SOS Now
          </a>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-nex-gradient flex items-center justify-center font-black text-white text-xl shadow-lg shadow-orange-500/30">
                S
              </div>
              <div>
                <span className="text-lg font-black tracking-wider text-white block">
                  SALFORD
                </span>
                <span className="text-[10px] tracking-widest text-orange-400 uppercase font-mono block">
                  Future Highway City
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              Kerala’s premier network of 4-acre world-class highway wayside cities on National Highway 66.
              Delivering high-power EV supercharging, authentic Malabar dining, executive workspaces, and luxury rest pods.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Reg: MSCS/CR/1691/2026 (Govt. of India)</span>
            </div>
          </div>

          {/* Column 2: Wayside Amenities */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Campus Amenities
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#amenities" className="hover:text-orange-400 transition-colors">
                  350kW DC EV Charging
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-orange-400 transition-colors">
                  Malabar Heritage Diner
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-orange-400 transition-colors">
                  Executive Boardrooms
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-orange-400 transition-colors">
                  Luxury Snooze Pods
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-orange-400 transition-colors">
                  Driver Welfare & Trauma Care
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corridor Locations */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              NH 66 Corridor Hubs
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Kochi Gateway (KM 430)
                </a>
              </li>
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Thrissur Interchange (KM 362)
                </a>
              </li>
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Kozhikode Malabar (KM 240)
                </a>
              </li>
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Kannur Coastal (KM 145)
                </a>
              </li>
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Trivandrum Terminal (KM 592)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Institutional & Society */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Governance & Legal
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#governance" className="hover:text-orange-400 transition-colors">
                  Multi-State Society Act
                </a>
              </li>
              <li>
                <a href="#governance" className="hover:text-orange-400 transition-colors">
                  Annual Audit Compliance
                </a>
              </li>
              <li>
                <a href="#governance" className="hover:text-orange-400 transition-colors">
                  Green Solar Net Metering
                </a>
              </li>
              <li>
                <a href="#app" className="hover:text-orange-400 transition-colors">
                  NexMile Privacy Policy
                </a>
              </li>
              <li>
                <a href="#app" className="hover:text-orange-400 transition-colors">
                  Terms of Highway Access
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p className="text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} Salford Multi-State Housing and Construction Cooperative Society Limited. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-orange-400" />
          </button>
        </div>

      </div>
    </footer>
  );
}
