'use client';

import { ArrowUp, ArrowUpRight, ShieldCheck, PhoneCall } from 'lucide-react';
import FooterCircuitAnimation from '@/components/FooterCircuitAnimation';

export default function FooterHeaderSection() {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#040508] border-t border-white/10 text-white overflow-hidden">
      
      {/* Terminal Industries Highway Circuit & Traveling Laser Spark Animation */}
      <FooterCircuitAnimation />

      {/* Footer Header matching Terminal Industries footer-header */}
      <div className="relative z-10 py-16 sm:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 sm:gap-10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-widest text-orange-400 font-semibold mb-4 block">
              [ NATIONAL HIGHWAY 66 KERALA ]
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight leading-[1.05] break-words">
              The highway of the future <br />
              <span className="text-nex-gradient">starts today.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">
            <a
              href="#journey"
              className="button-tilt-primary py-3.5 sm:py-4 px-6 sm:px-8 text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 group text-center"
            >
              <span>Take Charge of Your Highway</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            
            <a
              href="tel:18004257253"
              className="button-tilt py-3.5 sm:py-4 px-5 sm:px-6 text-xs text-slate-300 flex items-center justify-center gap-2 text-center"
            >
              <PhoneCall className="w-3.5 h-3.5 text-orange-400" />
              <span>1800-425-SALFORD</span>
            </a>
          </div>
        </div>
      </div>

      {/* Directory Columns */}
      <div className="relative z-10 py-12 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          
          {/* Brand Info (2 cols) */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-nex-gradient flex items-center justify-center font-black text-white text-xl shadow-lg shadow-orange-500/25">
                S
              </div>
              <div>
                <span className="text-lg font-black tracking-wider text-white block">
                  SALFORD
                </span>
                <span className="text-[10px] tracking-widest text-orange-400 uppercase font-mono block">
                  FUTURE HIGHWAY CITY
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              Kerala’s pioneering network of 4-acre world-class wayside mobility hubs along National Highway 66.
              Delivering high-power 350kW DC EV fast charging, authentic Malabar dining, executive workspaces, and luxury rest pods.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Reg: MSCS/CR/1691/2026 (Govt. of India)</span>
            </div>
          </div>

          {/* Column 2: Platform Pillars */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Platform Pillars
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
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
                  Luxury Snooze Suites
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-orange-400 transition-colors">
                  Commercial Driver Care
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corridor Locations */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              NH 66 Corridors
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Kochi Gateway (KM 430)
                </a>
              </li>
              <li>
                <a href="#corridors" className="hover:text-orange-400 transition-colors">
                  Thrissur Central (KM 362)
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
                  Trivandrum Capital (KM 592)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Institutional Trust */}
          <div>
            <h5 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Governance & Legal
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#governance" className="hover:text-orange-400 transition-colors">
                  Multi-State Society Act
                </a>
              </li>
              <li>
                <a href="#governance" className="hover:text-orange-400 transition-colors">
                  Statutory Audit Compliance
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
                  FastTag Terms of Access
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Salford Multi-State Housing and Construction Cooperative Society Limited.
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
