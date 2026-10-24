'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Zap, Utensils, Briefcase, BedDouble, Plus, Minus } from 'lucide-react';
import NotchedCard from '@/components/NotchedCard';

const capabilities = [
  {
    id: 'mobility',
    num: '01',
    category: 'CLEAN MOBILITY',
    title: '350kW DC Ultra-Fast EV Charging Plaza',
    description:
      'Engineered for maximum highway throughput. 32 liquid-cooled DC dispensers powered by rooftop solar canopies and high-capacity battery energy storage (BESS), recharging electric vehicles in 18 minutes.',
    image: '/assets/ev_charging_hub.jpg',
    metrics: ['32 Fast-Charging Bays', '350 kW Peak Power', 'CCS2 & GB/T Direct'],
    icon: Zap,
    glowColor: 'amber' as const,
  },
  {
    id: 'dining',
    num: '02',
    category: 'CULINARY HOSPITALITY',
    title: 'Authentic Malabar Heritage Diner & Food Court',
    description:
      'Elevating roadside food quality to five-star standards. Featuring steaming Thalassery Dum Biryani, authentic Malabar breakfast, artisanal chai counters, and regional farm-fresh sourcing.',
    image: '/assets/food_court.jpg',
    metrics: ['450+ Diners Seating', 'Pre-Order on NexMile', 'Zero Food Wait'],
    icon: Utensils,
    glowColor: 'emerald' as const,
  },
  {
    id: 'business',
    num: '03',
    category: 'EXECUTIVE PODS',
    title: 'Soundproof Boardrooms & Highway Co-Working',
    description:
      'High-speed corporate business on the move. Acoustic sound-isolated conference pods equipped with 4K video conferencing, 1 Gbps dedicated fiber mesh Wi-Fi, and barista service.',
    image: '/assets/meeting_room.jpg',
    metrics: ['1 Gbps Dedicated Wi-Fi', '6 Executive Pods', 'RFID Hourly Access'],
    icon: Briefcase,
    glowColor: 'cyan' as const,
  },
  {
    id: 'rest',
    num: '04',
    category: 'REJUVENATION & WELLNESS',
    title: 'Luxury Snooze Pods & Driver Welfare Lounges',
    description:
      'Combat highway fatigue effectively. Sanitized shower cubicles, soundproof micro-stay snooze suites for families, and dedicated free rest facilities for commercial truck drivers.',
    image: '/assets/twilight_campus.jpg',
    metrics: ['24 Private Snooze Pods', '24/7 Hot Showers', 'Emergency Trauma Bay'],
    icon: BedDouble,
    glowColor: 'amber' as const,
  },
];

export default function PlatformExpandableSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 md:px-12 bg-white text-[#052424] border-b border-slate-200 overflow-hidden select-none">
      
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#05242405_1px,transparent_1px),linear-gradient(to_bottom,#05242405_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header: Crisp White Background with Dark Technical Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#052424]/60 font-semibold mb-3 block">
              [ 4-ACRE INTEGRATED ECOSYSTEM ]
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#052424] tracking-tight uppercase leading-tight break-words">
              One Unified Network. <br />
              <span className="text-nex-gradient">Infinite Possibilities.</span>
            </h2>
          </div>
          <p className="max-w-md text-[#052424]/70 text-xs sm:text-base leading-relaxed">
            Every Salford wayside campus connects high-speed mobility with executive business and authentic Kerala hospitality. Explore each integrated pillar.
          </p>
        </div>

        {/* 2-Column: Left Accordion, Right Active NotchedCard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Left Column: Capability Accordion List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {capabilities.map((cap, idx) => {
              const isOpen = activeTab === idx;
              return (
                <div
                  key={cap.id}
                  onClick={() => setActiveTab(idx)}
                  className={`cursor-pointer rounded-2xl border transition-all duration-300 p-6 ${
                    isOpen
                      ? 'bg-nex-gradient text-white border-transparent shadow-xl shadow-orange-500/25 scale-[1.01]'
                      : 'bg-[#F8FAFC] hover:bg-slate-100 text-[#052424] border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono font-bold ${isOpen ? 'text-white' : 'text-slate-400'}`}>
                        {cap.num}
                      </span>
                      <span className={`text-[10px] font-mono tracking-widest uppercase ${isOpen ? 'text-white/80' : 'text-slate-500'}`}>
                        {cap.category}
                      </span>
                    </div>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-white" />
                    ) : (
                      <Plus className="w-4 h-4 text-slate-400" />
                    )}
                  </div>

                  <h3
                    className={`text-base font-bold transition-colors ${
                      isOpen ? 'text-white' : 'text-[#052424]'
                    }`}
                  >
                    {cap.title}
                  </h3>

                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-white/90 leading-relaxed animate-in fade-in duration-300 font-sans font-medium">
                      {cap.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Stage with NotchedCard Silhouette */}
          <div className="lg:col-span-7">
            <NotchedCard
              glowColor={capabilities[activeTab].glowColor}
              showLineAnimation={true}
              className="h-full"
            >
              <div className="relative min-h-[340px] sm:min-h-[460px] h-full flex flex-col justify-end p-5 sm:p-12 overflow-hidden">
                <Image
                  src={capabilities[activeTab].image}
                  alt={capabilities[activeTab].title}
                  fill
                  className="object-cover object-center transition-all duration-700 brightness-[0.55] contrast-[1.15]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                <div className="relative z-10">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2 sm:mb-3 inline-block">
                    {capabilities[activeTab].category}
                  </span>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
                    {capabilities[activeTab].title}
                  </h3>

                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-5 border-t border-white/20 flex flex-wrap gap-2 sm:gap-3">
                    {capabilities[activeTab].metrics.map((m, i) => (
                      <span
                        key={i}
                        className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs font-mono text-white shadow-sm"
                      >
                        ⚡ {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </NotchedCard>
          </div>

        </div>

      </div>
    </section>
  );
}
