'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MapPin, Zap, Utensils, CheckCircle2, ChevronRight, Navigation } from 'lucide-react';
import NotchedCard from '@/components/NotchedCard';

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
    <section id="corridors" className="relative py-16 sm:py-28 px-4 sm:px-6 md:px-12 bg-white text-[#052424] border-b border-slate-200 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Title: Crisp White Background with Dark Typography */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-[#052424] font-mono text-[11px] sm:text-xs uppercase tracking-wider mb-3 sm:mb-4">
            <Navigation className="w-3.5 h-3.5 text-orange-500" />
            <span>National Highway 66 Kerala Network</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#052424] tracking-tight uppercase leading-tight break-words">
            Connecting Kerala’s <span className="text-nex-gradient">Entire 6-Lane Spine</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-[#052424]/70 text-xs sm:text-base leading-relaxed">
            From the northern beaches of Kannur to the capital in Trivandrum, Salford Future Highway Cities are spaced every 80–100 km, ensuring you never run low on battery, food, or comfort.
          </p>
        </div>

        {/* 2-Column: Left City Node List on White, Right NotchedCard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-stretch">
          
          {/* Left Column: Interactive Corridor Node List */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#052424]/60 mb-1 px-1">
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
                      ? 'bg-nex-gradient text-white border-transparent shadow-xl shadow-orange-500/25 scale-[1.02]'
                      : 'bg-[#F8FAFC] hover:bg-slate-100 text-[#052424] border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-black/40 text-white shadow-md border border-white/20'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      0{idx + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-base font-bold flex items-center gap-1.5 truncate">
                        <span className="truncate">{city.name}</span>
                        {isSelected && (
                          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-orange-400 animate-ping shrink-0" />
                        )}
                      </h4>
                      <p
                        className={`text-[10px] sm:text-xs font-mono mt-0.5 truncate ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {city.corridorKM} • {city.eta}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-2">
                    <span
                      className={`text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        city.status === 'Operational'
                          ? 'bg-emerald-500/20 text-emerald-600 border border-emerald-500/30'
                          : city.status === 'Commissioning'
                          ? 'bg-amber-500/20 text-amber-600 border border-amber-500/30'
                          : 'bg-slate-200 text-slate-600 border border-slate-300'
                      }`}
                    >
                      {city.status}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'rotate-90 text-orange-400' : 'text-slate-400'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Selected City Card with NotchedCard Architecture */}
          <div className="lg:col-span-7">
            <NotchedCard glowColor="amber" showLineAnimation={true} className="h-full">
              <div className="p-5 sm:p-10 flex flex-col justify-between h-full min-h-[auto] sm:min-h-[500px]">
                
                {/* Photo Thumbnail */}
                <div>
                  <div className="relative h-44 sm:h-60 w-full rounded-2xl overflow-hidden mb-4 sm:mb-6 border border-white/10">
                    <Image
                      src={selectedCity.thumbnail}
                      alt={selectedCity.name}
                      fill
                      className="object-cover object-center brightness-[0.75] contrast-[1.1]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                    
                    <div className="absolute top-3 left-3 px-2.5 sm:px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs font-mono text-white">
                      <MapPin className="w-3.5 h-3.5 text-orange-400 inline mr-1" />
                      {selectedCity.corridorKM}
                    </div>

                    <div className="absolute top-3 right-3 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/30 border border-emerald-400/50 text-emerald-300 text-[11px] sm:text-xs font-bold font-mono">
                      ● {selectedCity.status}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-3xl font-extrabold text-white drop-shadow-sm">
                    {selectedCity.name}
                  </h3>
                  <p className="text-white/90 text-xs sm:text-sm mt-1 font-medium">
                    {selectedCity.location}
                  </p>
                </div>

                {/* Hub Metrics */}
                <div className="my-4 sm:my-6 py-3 sm:py-4 border-y border-white/20 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <span className="text-white/80 text-[11px] sm:text-xs font-mono uppercase tracking-wider block">
                      EV Chargers Free
                    </span>
                    <span className="text-lg sm:text-2xl font-black text-white mt-0.5 sm:mt-1 font-mono block drop-shadow-sm">
                      {selectedCity.availableBays} <span className="text-xs text-white/80 font-normal">/ {selectedCity.evBays} Free</span>
                    </span>
                  </div>

                  <div>
                    <span className="text-white/80 text-[11px] sm:text-xs font-mono uppercase tracking-wider block">
                      Dine Capacity
                    </span>
                    <span className="text-lg sm:text-2xl font-black text-white mt-0.5 sm:mt-1 font-mono block drop-shadow-sm">
                      {selectedCity.diningCapacity}+ <span className="text-xs text-white/80 font-normal">Seats</span>
                    </span>
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-white/80 text-[11px] sm:text-xs font-mono uppercase tracking-wider block">
                      FastTag RFID
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-white mt-1 sm:mt-2 block flex items-center gap-1 drop-shadow-sm">
                      <CheckCircle2 className="w-4 h-4 text-white" /> Auto Ingress
                    </span>
                  </div>
                </div>

                {/* Direct Action */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="text-xs text-white/90 font-medium">
                    Real-time bay reservations synced via NexMile super-app
                  </div>
                  <a
                    href="#journey"
                    className="py-2.5 px-6 rounded-full bg-black/80 hover:bg-black text-white text-xs font-mono font-bold shadow-md transition-all text-center justify-center"
                  >
                    Reserve Highway Bay
                  </a>
                </div>

              </div>
            </NotchedCard>
          </div>

        </div>

      </div>
    </section>
  );
}
