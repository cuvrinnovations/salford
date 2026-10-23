'use client';

import { ArrowUpRight, Zap, Building2, MapPin } from 'lucide-react';
import Image from 'next/image';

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
  },
];

export default function ProductGridSection() {
  return (
    <section className="relative py-28 px-6 sm:px-12 bg-[#06070B] border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header matching Terminal Industries product-grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-orange-400 font-semibold mb-3 block">
              [ MODULAR WAYSIDE ADOPTION ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-tight">
              Fix one highway problem today. <br />
              <span className="text-nex-gradient">Expand on your timetable.</span>
            </h2>
          </div>
          <p className="max-w-md text-slate-400 text-sm sm:text-base leading-relaxed">
            Whether you need a reliable 18-minute EV charge, a quiet corporate conference room on the go, or a family-friendly rest hub, Salford adapts to your schedule.
          </p>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-3xl overflow-hidden glass-card border border-white/10 hover:border-orange-500/50 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Preview with Terminal Overlay */}
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.7] contrast-[1.1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D101A] via-transparent to-black/30" />
                
                {/* Step badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-orange-400 tracking-wider">
                  {item.step}
                </div>

                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-mono text-slate-300">
                  {item.tag}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[#0D101A]/95">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Tilt Button */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <a
                    href={item.href}
                    className="button-tilt w-full flex items-center justify-between group-hover:border-orange-500/60"
                  >
                    <span>{item.action}</span>
                    <ArrowUpRight className="w-4 h-4 ml-2 text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
