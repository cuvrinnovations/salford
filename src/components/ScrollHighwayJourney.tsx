'use client';

import Image from 'next/image';
import { BatteryCharging, Compass, Navigation2, Shield, Utensils, Zap, MapPin, Gauge, ChevronRight } from 'lucide-react';

export default function ScrollHighwayJourney() {
  const milestones = [
    {
      step: '01',
      tag: 'Highway Corridor',
      corridor: 'NH 66 6-Lane Expressway',
      title: 'A New Era of Highway Travel on NH 66',
      description:
        'Cruising down Kerala’s freshly upgraded 6-lane National Highway 66. Smooth black asphalt, tropical palm-lined vistas, and high-speed transit connecting Kochi, Kannur, and Kozhikode.',
      badge: '6-Lane Greenfield Standard',
      icon: Navigation2,
      accentColor: 'text-orange-400',
      badgeBorder: 'border-orange-500/30 bg-orange-500/10 text-orange-400',
    },
    {
      step: '02',
      tag: 'Smart In-Cabin Sync',
      corridor: 'Connected Infotainment Hub',
      title: 'NexMile Super-App Coordinates Every Mile',
      description:
        'Vehicle telemetry automatically synchronizes with the Salford network: ultra-fast charging bay #04 is reserved, and authentic dining orders are pre-dispatched to the kitchen.',
      badge: '350kW DC Bay Queued',
      icon: Zap,
      accentColor: 'text-cyan-400',
      badgeBorder: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    },
    {
      step: '03',
      tag: 'Exit Deceleration',
      corridor: 'Approaching Exit 14',
      title: 'Exit 14: Welcome to Salford Oasis',
      description:
        'Decelerating off the expressway onto the dedicated Salford slip road. The illuminated architectural pylon welcomes travelers to a fully integrated 4-acre world-class wayside city.',
      badge: 'Automated FastTag RFID Entry',
      icon: Compass,
      accentColor: 'text-amber-400',
      badgeBorder: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    },
    {
      step: '04',
      tag: 'Destination Reached',
      corridor: '0.0 KM • Parked & Plugged',
      title: 'Park • Charge • Dine • Rest • Recharge',
      description:
        'Arrive at Salford Future Highway City. Step into luxury rest suites, savor traditional Malabar delicacies, or host executive conferences while your vehicle charges in 18 minutes.',
      badge: '100% Solar-Powered Campus',
      icon: BatteryCharging,
      accentColor: 'text-emerald-400',
      badgeBorder: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    },
  ];

  return (
    <section
      id="journey"
      className="relative w-full py-16 sm:py-32 bg-[#06070B] text-white flex flex-col justify-between select-none overflow-hidden"
    >
      {/* Background Aerial Highway Image with Deep Vignette */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image
          src="/assets/nh66_aerial.jpg"
          alt="National Highway 66 Kerala Aerial View"
          fill
          className="object-cover object-center brightness-[0.32] contrast-[1.15]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06070B] via-black/60 to-[#06070B]" />
        <div className="absolute inset-0 bg-radial-[at_center] from-transparent via-[#06070B]/70 to-[#06070B]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        {/* Top Section Header & HUD */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16 pb-6 sm:pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 font-mono text-[11px] sm:text-xs uppercase tracking-widest mb-3 sm:mb-4">
              <Navigation2 className="w-3.5 h-3.5" />
              <span>HIGHWAY JOURNEY ORCHESTRATION</span>
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white max-w-2xl break-words">
              From High-Speed Transit to{' '}
              <span className="text-nex-gradient">Effortless Sanctuary</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-slate-300 text-xs sm:text-base max-w-xl leading-relaxed font-normal">
              Experience the future of interstate travel along National Highway 66—seamlessly transitioning
              from multi-lane cruising to ultra-fast charging, gourmet dining, and executive relaxation.
            </p>
          </div>

          {/* Real-Time Telemetry Badge */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <div>
                <span className="text-slate-400 text-[10px] block">CORRIDOR</span>
                <span className="text-white font-bold">NH 66 KERALA</span>
              </div>
            </div>

            <div className="h-6 w-px bg-white/10 hidden sm:block" />

            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-orange-400" />
              <div>
                <span className="text-slate-400 text-[10px] block">CRUISE SPEED</span>
                <span className="text-white font-bold">110 KM/H</span>
              </div>
            </div>

            <div className="h-6 w-px bg-white/10 hidden sm:block" />

            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="text-slate-400 text-[10px] block">FAST CHARGING</span>
                <span className="text-cyan-300 font-bold">32 BAYS READY</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Journey Milestones Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {milestones.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-orange-500/40 hover:bg-white/[0.06] transition-all duration-300 shadow-2xl"
              >
                {/* Card Top: Step Indicator & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black font-mono text-white/30 group-hover:text-orange-400/80 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className={`w-5 h-5 ${item.accentColor}`} />
                    </div>
                  </div>

                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                    {item.tag}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Card Bottom: Badge */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold border ${item.badgeBorder}`}>
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Row */}
        <div className="mt-10 sm:mt-12 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-orange-500/10 via-red-500/10 to-transparent border border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-nex-gradient flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/30">
              <BatteryCharging className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">Experience Salford Future Highway City</h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Kerala’s first 4-acre integrated transit city on the NH 66 greenfield corridor.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href="#amenities"
              className="px-5 sm:px-6 py-3 rounded-full bg-nex-gradient text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 text-center"
            >
              <span>Explore Campus Amenities</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href="#corridors"
              className="px-5 sm:px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-all text-center justify-center"
            >
              View Network Map
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
