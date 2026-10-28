'use client';

import Image from 'next/image';
import { Zap, Briefcase, Bed, UtensilsCrossed, ShieldCheck, Plane } from 'lucide-react';
import HeroSketchAnimation from '@/components/HeroSketchAnimation';

export default function AmenitiesBentoSection() {
  return (
    <section id="highway" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-black text-white select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header: Minimal & Crisp */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[10px] sm:text-xs font-mono text-neutral-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>PROJECT 01 // SALFORD HIGHWAY CITY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight">
            Designed for highway transit. <br />
            Engineered for comfort.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
            Every 4-acre Salford campus integrates 350kW ultra-fast charging, executive business suites, and private rest pods under one architectural canopy.
          </p>
        </div>

        {/* Interactive CAD Architectural Blueprint Showcase */}
        <div className="mb-12 rounded-3xl bg-[#080808] border border-[#222222] p-4 sm:p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">
                INTERACTIVE 3D CAD BLUEPRINT
              </span>
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                Standardized 4.0-Acre Campus Architecture
              </h3>
            </div>
            <span className="text-xs font-mono text-neutral-500 hidden sm:inline">
              LIVE 3D PERSPECTIVE // MOVE CURSOR TO ROTATE
            </span>
          </div>
          <HeroSketchAnimation />
        </div>

        {/* Modern Bento Grid: High Contrast, 1px Hairline Borders, Zero Gradients */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          
          {/* Bento Card 1: 350kW EV Supergrid (Span 8) */}
          <div className="md:col-span-12 lg:col-span-8 rounded-3xl bg-[#0A0A0A] border border-[#222222] hover:border-[#383838] transition-colors p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
            <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden mb-6 bg-[#111111]">
              <Image
                src="/assets/ev_charging_hub.jpg"
                alt="350kW Liquid-Cooled EV Charging Grid"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
              />
              <div className="absolute top-4 left-4 bg-black/90 border border-[#333333] px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider text-white">
                32 DC Fast Bays
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-white" />
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
                  350kW Ultra-Fast EV Supergrid
                </h3>
              </div>
              <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed">
                Liquid-cooled charging dispensers delivering up to 300 km of range in 15 minutes. Reserve charging bays in advance through the NexMile mobile app to eliminate queues.
              </p>
            </div>
          </div>

          {/* Bento Card 2: Executive Workstations & Boardroom (Span 4) */}
          <div className="md:col-span-6 lg:col-span-4 rounded-3xl bg-[#0A0A0A] border border-[#222222] hover:border-[#383838] transition-colors p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
            <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden mb-6 bg-[#111111]">
              <Image
                src="/assets/meeting_room.jpg"
                alt="Soundproof Corporate Boardrooms"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="w-5 h-5 text-white" />
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white uppercase">
                  Executive Workstations
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Acoustically isolated boardrooms, 1 Gbps fiber connectivity, and smart presentation displays for corporate teams on the highway.
              </p>
            </div>
          </div>

          {/* Bento Card 3: Snooze Pods & Rest Dormitory (Span 4) */}
          <div className="md:col-span-6 lg:col-span-4 rounded-3xl bg-[#0A0A0A] border border-[#222222] hover:border-[#383838] transition-colors p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
            <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden mb-6 bg-[#111111]">
              <Image
                src="/assets/salford_dormitory_interior.jpg"
                alt="Luxury Snooze Pods and Rest Cabins"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Bed className="w-5 h-5 text-white" />
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white uppercase">
                  Luxury Snooze Pods
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Soundproof rest capsules with automated climate control, orthopedic bedding, and hourly booking for refreshed driving.
              </p>
            </div>
          </div>

          {/* Bento Card 4: Malabar Culinary Food Court (Span 4) */}
          <div className="md:col-span-6 lg:col-span-4 rounded-3xl bg-[#0A0A0A] border border-[#222222] hover:border-[#383838] transition-colors p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
            <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden mb-6 bg-[#111111]">
              <Image
                src="/assets/food_court.jpg"
                alt="Authentic Malabar Food Court"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <UtensilsCrossed className="w-5 h-5 text-white" />
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white uppercase">
                  Heritage Food Court
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Authentic Malabar cuisine and global quick-service brands. Pre-order meals via NexMile for instant service upon parking.
              </p>
            </div>
          </div>

          {/* Bento Card 5: Helipad & Vertiport (Span 4) */}
          <div className="md:col-span-6 lg:col-span-4 rounded-3xl bg-[#0A0A0A] border border-[#222222] hover:border-[#383838] transition-colors p-6 sm:p-8 flex flex-col justify-between overflow-hidden group">
            <div className="relative w-full h-44 sm:h-52 rounded-2xl overflow-hidden mb-6 bg-[#111111]">
              <Image
                src="/assets/salford_helipad.jpg"
                alt="Rooftop Helipad & Emergency Evacuation Vertiport"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Plane className="w-5 h-5 text-white" />
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white uppercase">
                  Rooftop Vertiport
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Aviation-grade helipad and future eVTOL passenger platform supporting medical trauma evacuation and executive transit.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
