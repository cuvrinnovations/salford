'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Zap, Utensils, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface HighwayCity {
  id: string;
  name: string;
  corridorKM: string;
  location: string;
  thumbnail: string;
  evBays: number;
  availableBays: number;
  diningCapacity: number;
  status: 'Operational' | 'Commissioning' | 'Phase 2';
  highlights: string[];
}

const highwayCities: HighwayCity[] = [
  {
    id: 'kochi',
    name: 'Kochi Expressway Gateway',
    corridorKM: 'NH 66 • KM 430',
    location: 'Edappally - Aluva Arterial Bypass',
    thumbnail: '/assets/campus_clean.jpg',
    evBays: 32,
    availableBays: 14,
    diningCapacity: 450,
    status: 'Operational',
    highlights: ['350kW Ultra-Fast Chargers', 'Executive Business Boardrooms', 'Multi-Cuisine Food Court'],
  },
  {
    id: 'thrissur',
    name: 'Thrissur Central Interchange',
    corridorKM: 'NH 66 • KM 362',
    location: 'Chavakkad - Guruvayur Junction',
    thumbnail: '/assets/ev_charging_hub.jpg',
    evBays: 24,
    availableBays: 9,
    diningCapacity: 380,
    status: 'Operational',
    highlights: ['Solar Canopy Fast Charging', 'Pilgrim Rest Lounges', 'Traditional Kerala Diner'],
  },
  {
    id: 'kozhikode',
    name: 'Kozhikode Malabar Hub',
    corridorKM: 'NH 66 • KM 240',
    location: 'Pantheerankavu - Calicut Bypass',
    thumbnail: '/assets/food_court.jpg',
    evBays: 28,
    availableBays: 18,
    diningCapacity: 500,
    status: 'Operational',
    highlights: ['Thalassery Heritage Food Court', 'Snooze Suites & Spa', 'Tesla/CCS2 Superchargers'],
  },
  {
    id: 'kannur',
    name: 'Kannur Coastal Oasis',
    corridorKM: 'NH 66 • KM 145',
    location: 'Thalassery - Kannur 6-Lane Expressway',
    thumbnail: '/assets/entrance_arch.jpg',
    evBays: 20,
    availableBays: 12,
    diningCapacity: 320,
    status: 'Commissioning',
    highlights: ['Beachfront Highway Access', 'Heavy Vehicle Transit Bays', '24/7 Medical Clinic'],
  },
  {
    id: 'trivandrum',
    name: 'Trivandrum Capital Terminal',
    corridorKM: 'NH 66 • KM 592',
    location: 'Kazhakkoottam Technopark Corridor',
    thumbnail: '/assets/twilight_campus.jpg',
    evBays: 36,
    availableBays: 22,
    diningCapacity: 480,
    status: 'Phase 2',
    highlights: ['Technopark Executive Pods', 'Automated Parking', 'Rooftop Helipad'],
  },
];

export default function CorridorMapSection() {
  const [selectedCity, setSelectedCity] = useState<HighwayCity>(highwayCities[0]);

  return (
    <section id="network" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-black text-white border-t border-[#1F1F1F] select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mb-3">
              [ KERALA GREENFIELD SPINE ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              Five Regional Hubs. <br />
              Connected in Real-Time.
            </h2>
          </div>
          <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
            Standardized wayside plazas situated at 80 km intervals along Kerala’s 6-lane National Highway 66 corridor.
          </p>
        </div>

        {/* 2-Column Clean Interactive Hub Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Minimalist Hub List */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {highwayCities.map((city) => {
              const isSelected = selectedCity.id === city.id;
              return (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city)}
                  className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-150 flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#141414] border-white text-white'
                      : 'bg-[#0A0A0A] border-[#222222] text-neutral-400 hover:border-[#333333] hover:text-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-bold tracking-wider uppercase text-neutral-400">
                        {city.corridorKM}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">
                        {city.status}
                      </span>
                    </div>
                    <div className="text-base sm:text-lg font-bold tracking-tight text-white">
                      {city.name}
                    </div>
                  </div>

                  <div className="text-right pl-3 shrink-0">
                    <span className="text-xs font-mono font-bold text-white block">
                      {city.availableBays} / {city.evBays}
                    </span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
                      Bays Free
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Selected Hub Showcase Card */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0A0A0A] border border-[#222222] p-6 sm:p-8 flex flex-col justify-between">
            <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden mb-6 bg-[#111111]">
              <Image
                src={selectedCity.thumbnail}
                alt={selectedCity.name}
                fill
                className="object-cover object-center brightness-95"
              />
              <div className="absolute top-4 left-4 bg-black/90 border border-[#333333] px-3.5 py-1.5 rounded-full text-xs font-mono text-white flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-white" />
                <span>{selectedCity.corridorKM}</span>
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <h3 className="text-2xl font-bold tracking-tight text-white uppercase">
                  {selectedCity.name}
                </h3>
                <span className="text-xs font-mono text-neutral-400">
                  {selectedCity.location}
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1F1F1F] mb-6 font-mono text-xs">
                <div>
                  <span className="text-neutral-500 uppercase text-[10px] block">EV Charging</span>
                  <span className="text-white font-bold">{selectedCity.evBays} DC Bays ({selectedCity.availableBays} Avail)</span>
                </div>
                <div>
                  <span className="text-neutral-500 uppercase text-[10px] block">Dining Capacity</span>
                  <span className="text-white font-bold">{selectedCity.diningCapacity} Seats</span>
                </div>
                <div>
                  <span className="text-neutral-500 uppercase text-[10px] block">Clearance</span>
                  <span className="text-white font-bold">&lt; 2.0s FastTag</span>
                </div>
              </div>

              {/* Highlights Pill List */}
              <div className="flex flex-wrap gap-2">
                {selectedCity.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-[#222222] text-xs text-neutral-300"
                  >
                    <CheckCircle2 className="w-3 h-3 text-white" />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
