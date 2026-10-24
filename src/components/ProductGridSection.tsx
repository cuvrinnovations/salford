'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import NotchedCard from '@/components/NotchedCard';

const products = [
  {
    step: '01 FAST START',
    title: 'Fix One Problem on the Highway',
    description:
      'Long charging queues, unhygienic roadside dining, or fatigue — start with the single bottleneck slowing your journey down today. Experience 350kW fast charging with instant bay reservations.',
    action: 'Reserve 350kW Bay',
    href: '#journey',
    image: '/assets/ev_charging_hub.jpg',
    tag: 'Instant Access',
    glowColor: 'amber' as const,
  },
  {
    step: '02 SINGLE SITE & GROWING',
    title: 'The 4-Acre Complete Highway Oasis',
    description:
      'Step into an integrated modern campus: authentic Malabar Dum Biryani, soundproof executive boardroom suites, private snooze pods, and sanitized shower amenities.',
    action: 'Explore Campus Amenities',
    href: '#amenities',
    image: '/assets/campus_clean.jpg',
    tag: 'Full Hospitality',
    glowColor: 'emerald' as const,
  },
  {
    step: '03 CORRIDOR SCALE',
    title: 'The Entire Kerala 6-Lane Spine',
    description:
      'Standardized world-class hubs spaced every 80 km along National Highway 66: Kochi, Thrissur, Kozhikode, Kannur, and Trivandrum linked through the NexMile super-app.',
    action: 'View Highway Corridor',
    href: '#corridors',
    image: '/assets/twilight_campus.jpg',
    tag: '5 Regional Hubs',
    glowColor: 'cyan' as const,
  },
];

export default function ProductGridSection() {
  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 md:px-12 bg-[#06070B] text-white border-b border-white/5 overflow-hidden select-none">
      
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header: Dark Technical Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-orange-400 font-semibold mb-3 block">
              [ MODULAR WAYSIDE ADOPTION • TERMINAL STANDARDS ]
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight uppercase leading-tight break-words">
              Fix one highway problem today. <br />
              <span className="text-nex-gradient">Expand on your timetable.</span>
            </h2>
          </div>
          <p className="max-w-md text-slate-400 text-xs sm:text-base leading-relaxed font-normal">
            Whether you need a reliable 18-minute EV charge, a quiet corporate conference room on the go, or a family-friendly rest hub, Salford adapts to your schedule.
          </p>
        </div>

        {/* 3-Column Product Grid with NotchedCard Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {products.map((item, idx) => (
            <NotchedCard
              key={idx}
              glowColor={item.glowColor}
              showLineAnimation={true}
              className="h-full"
            >
              <div className="p-5 sm:p-8 flex flex-col justify-between h-full min-h-[auto] sm:min-h-[480px]">
                {/* Image Preview with Top Notch Alignment */}
                <div>
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-6 border border-white/10">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center brightness-[0.75] contrast-[1.1] hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-orange-400">
                      {item.step}
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-mono text-white">
                      {item.tag}
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-white tracking-tight leading-snug drop-shadow-sm">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-white/90 leading-relaxed font-sans font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Action Button */}
                <div className="mt-8 pt-6 border-t border-white/20">
                  <a
                    href={item.href}
                    className="w-full py-3.5 px-6 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-between text-xs font-mono font-bold transition-all shadow-md"
                  >
                    <span>{item.action}</span>
                    <ArrowUpRight className="w-4 h-4 text-orange-400" />
                  </a>
                </div>
              </div>
            </NotchedCard>
          ))}
        </div>

      </div>
    </section>
  );
}
