'use client';

import Image from 'next/image';
import { Zap, UtensilsCrossed, Briefcase, BedDouble, ShieldCheck, Clock, Sparkles, ArrowUpRight } from 'lucide-react';

const amenities = [
  {
    id: 'ev-charging',
    title: '350kW Ultra-Fast DC EV Supercharging Plaza',
    category: 'Clean Energy & Mobility',
    description:
      'India’s most advanced highway charging hub. 32 high-power DC dispensers powered by rooftop solar canopies, delivering 10% to 80% charge in just 18 minutes with automated NexMile slot booking.',
    image: '/assets/ev_charging_hub.jpg',
    stats: [
      { label: 'Charging Power', value: 'Up to 350 kW' },
      { label: 'Dedicated Bays', value: '32 Simultaneous' },
      { label: 'Top-Up Duration', value: '18 Minutes' },
    ],
    colSpan: 'md:col-span-2 lg:col-span-2',
    icon: Zap,
    accent: 'from-amber-500 to-orange-500',
  },
  {
    id: 'malabar-dining',
    title: 'Malabar Heritage Diner & Gourmet Food Plaza',
    category: 'Culinary Hospitality',
    description:
      'A hygienic culinary haven serving authentic Thalassery Dum Biryani, flaky Malabar parottas, and traditional Sulaimani tea alongside international quick-service dining brands.',
    image: '/assets/food_court.jpg',
    stats: [
      { label: 'Seating Capacity', value: '450+ Diners' },
      { label: 'Cuisine Varieties', value: 'Authentic & Global' },
    ],
    colSpan: 'md:col-span-1 lg:col-span-1',
    icon: UtensilsCrossed,
    accent: 'from-orange-500 to-red-500',
  },
  {
    id: 'executive-suites',
    title: 'Executive Boardrooms & Highway Co-Working Pods',
    category: 'Highway Business Infrastructure',
    description:
      'Never miss a crucial board meeting while traveling. Soundproof conference suites equipped with 4K video conferencing, ultra-low latency gigabit mesh Wi-Fi, and barista service.',
    image: '/assets/meeting_room.jpg',
    stats: [
      { label: 'Wi-Fi Speed', value: '1 Gbps Dedicated' },
      { label: 'Meeting Rooms', value: '6 Smart Pods' },
    ],
    colSpan: 'md:col-span-1 lg:col-span-1',
    icon: Briefcase,
    accent: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'rest-suites',
    title: 'Luxury Micro-Stay Suites & Driver Rejuvenation',
    category: 'Hospitality & Wellness',
    description:
      'Designed to combat highway fatigue. Clean, sound-insulated private rest pods, sanitised hot shower cubicles, luggage storage, and 24/7 dedicated professional driver lounge amenities.',
    image: '/assets/twilight_campus.jpg',
    stats: [
      { label: 'Snooze Pods', value: '24 Soundproof Rooms' },
      { label: 'Availability', value: '24/7 On-Demand' },
    ],
    colSpan: 'md:col-span-2 lg:col-span-2',
    icon: BedDouble,
    accent: 'from-emerald-500 to-teal-500',
  },
];

export default function CampusBentoGrid() {
  return (
    <section id="amenities" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#06070B] overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-r from-orange-500/10 via-red-500/10 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>4-Acre World-Class Ecosystem</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Wayside Amenities Reimagined <br />
              <span className="text-nex-gradient">For The Electric Era</span>
            </h2>
          </div>
          <p className="max-w-md text-slate-400 text-sm sm:text-base leading-relaxed">
            Every Salford Future Highway City campus is strategically architected over 4 acres to eliminate highway fatigue, offering five-star hospitality alongside ultra-fast charging.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {amenities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`group relative rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-orange-500/40 transition-all duration-500 flex flex-col justify-between ${item.colSpan}`}
              >
                {/* Background Image Container */}
                <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.75] contrast-[1.1]"
                  />
                  {/* Subtle Gradient Shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D101A] via-[#0D101A]/50 to-transparent" />
                  
                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs font-semibold text-slate-200">
                    <Icon className="w-3.5 h-3.5 text-orange-400" />
                    <span>{item.category}</span>
                  </div>

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:bg-orange-500 group-hover:border-orange-400 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[#0D101A]/90">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-slate-400 text-xs sm:text-sm leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  {/* Stat Highlights */}
                  <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {item.stats.map((stat, idx) => (
                      <div key={idx} className="flex flex-col">
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                          {stat.label}
                        </span>
                        <span className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Master Architecture Banner */}
        <div className="mt-8 rounded-3xl overflow-hidden glass-card border border-white/10 relative p-8 sm:p-12">
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/campus_clean.jpg"
              alt="Salford 4-Acre Future Highway City Architecture"
              fill
              className="object-cover object-center brightness-[0.4] contrast-[1.15]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070B] via-[#06070B]/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Full-Spectrum Infrastructure</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              A Self-Sustaining Smart Highway Micro-City
            </h3>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              Equipped with 200+ secure parking bays, dedicated bus & commercial truck bays, solar canopies producing 450 kW of green energy daily, automated RFID FastTag entry, 24/7 trauma care, and high-speed satellite connectivity.
            </p>
            
            <div className="mt-6 flex flex-wrap gap-4 text-xs font-mono text-slate-300">
              <span className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10">
                ⚡ 450 kW Daily Solar Generation
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10">
                🛡️ 24/7 Medical Trauma Care
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10">
                🚗 200+ Smart Parking Slots
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
