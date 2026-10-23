'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Zap, Utensils, CheckCircle2, ChevronRight, Navigation } from 'lucide-react';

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
  eta: string;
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
    eta: 'Live Hub',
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
    eta: '45 mins from Kochi',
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
    eta: '2 hrs from Thrissur',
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
    eta: 'Opening Next Month',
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
    eta: 'Construction Q4 2026',
    highlights: ['Technopark Executive Pods', 'Multi-Storey Automated Parking', 'Rooftop Helipad'],
  },
];

export default function CorridorMapSection() {
  const [selectedCity, setSelectedCity] = useState<HighwayCity>(highwayCities[0]);

  return (
    <section id="corridors" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#080A10] border-t border-white/5 overflow-hidden">
      
      {/* Background flare */}
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-4">
            <Navigation className="w-3.5 h-3.5" />
            <span>National Highway 66 Kerala Network</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Connecting Kerala’s <span className="text-nex-gradient">Entire 6-Lane Spine</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            From the northern beaches of Kannur to the capital in Trivandrum, Salford Future Highway Cities are spaced every 80–100 km, ensuring you never run low on battery, food, or comfort.
          </p>
        </div>

        {/* 2-Column: Left SVG Map & Selector, Right Live Hub Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Corridor Node List & SVG Schematic */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1 px-2">
              Select Highway City to View Live Status
            </p>

            {highwayCities.map((city, idx) => {
              const isSelected = selectedCity.id === city.id;
              return (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                    isSelected
                      ? 'bg-gradient-to-r from-orange-500/20 via-red-500/10 to-transparent border-orange-500/60 shadow-lg shadow-orange-500/10 scale-[1.02]'
                      : 'bg-black/40 hover:bg-white/5 border-white/10 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs transition-colors ${
                        isSelected
                          ? 'bg-orange-500 text-black shadow-md'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      0{idx + 1}
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                        {city.name}
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
                        )}
                      </h4>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">
                        {city.corridorKM} • {city.eta}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        city.status === 'Operational'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : city.status === 'Commissioning'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-slate-700/50 text-slate-300 border border-white/10'
                      }`}
                    >
                      {city.status}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        isSelected ? 'rotate-90 text-orange-400' : ''
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Selected City Detailed Preview Card with Real Photo */}
          <div className="lg:col-span-7 glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
            
            {/* Real Photographic Thumbnail */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden">
              <Image
                src={selectedCity.thumbnail}
                alt={selectedCity.name}
                fill
                className="object-cover object-center transition-all duration-700 hover:scale-105 brightness-[0.8] contrast-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D101A] via-transparent to-black/40" />
              
              {/* Floating Corridor Pill */}
              <div className="absolute top-5 left-5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-xs font-mono text-white">
                <MapPin className="w-3.5 h-3.5 text-orange-400" />
                <span>{selectedCity.corridorKM}</span>
              </div>

              {/* Status Badge */}
              <div className="absolute top-5 right-5">
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/30 border border-emerald-400/50 text-emerald-300 text-xs font-bold font-mono shadow-lg">
                  ● {selectedCity.status}
                </span>
              </div>

              {/* City Title Overlay */}
              <div className="absolute bottom-5 left-5 right-5">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedCity.name}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  {selectedCity.location}
                </p>
              </div>
            </div>

            {/* Hub Metrics & Fast Facts */}
            <div className="p-6 sm:p-8 bg-[#0D101A]/95">
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-6 border-b border-white/10">
                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-orange-400" /> EV Superchargers
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-white mt-1">
                    {selectedCity.availableBays} <span className="text-xs text-slate-400 font-normal">/ {selectedCity.evBays} Free</span>
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-slate-400 text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-red-400" /> Dining Capacity
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-white mt-1">
                    {selectedCity.diningCapacity}+ <span className="text-xs text-slate-400 font-normal">Seats</span>
                  </span>
                </div>

                <div className="flex flex-col col-span-2 sm:col-span-1">
                  <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">
                    RFID FastTag Entry
                  </span>
                  <span className="text-base sm:text-lg font-bold text-emerald-400 mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Automated Gates
                  </span>
                </div>
              </div>

              {/* Campus Highlights list */}
              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Signature Campus Amenities
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {selectedCity.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200 font-medium flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Booking CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                <div className="text-xs text-slate-400">
                  Real-time bay reservations available on NexMile app
                </div>
                <a
                  href="#app"
                  className="px-6 py-2.5 rounded-xl bg-nex-gradient text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-orange-500/25"
                >
                  Reserve Charging Bay
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
