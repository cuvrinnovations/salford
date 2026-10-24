'use client';

import { ShieldCheck, Zap, Landmark, Award, Cpu, Radio, CheckCircle2, ArrowUpRight } from 'lucide-react';

const partners = [
  {
    name: 'Government of India',
    entity: 'Ministry of Cooperation',
    role: 'Statutory MSCS Authority',
    reg: 'MSCS/CR/1691/2026',
    status: 'Statutory Charter',
    icon: Landmark,
    accent: 'amber',
  },
  {
    name: 'NHAI Greenfield',
    entity: 'National Highways Authority',
    role: '6-Lane Highway Alignment',
    reg: 'NH 66 Coastal Spine',
    status: 'Expressway Route',
    icon: ShieldCheck,
    accent: 'emerald',
  },
  {
    name: 'NPCI FastTag',
    entity: 'National Payments Corp',
    role: 'Contactless RFID Ingress',
    reg: 'Sub-2s Barrier Lift',
    status: 'Automated Toll',
    icon: Radio,
    accent: 'cyan',
  },
  {
    name: 'BEE India',
    entity: 'Bureau of Energy Efficiency',
    role: 'Zero-Emission Wayside Hub',
    reg: 'Green Infrastructure',
    status: 'Certified Clean',
    icon: Zap,
    accent: 'emerald',
  },
  {
    name: 'KSEB Green Power',
    entity: 'Kerala State Electricity Board',
    role: 'Solar Wheeling Microgrid',
    reg: '450 kW Daily Solar',
    status: '100% Renewable',
    icon: Cpu,
    accent: 'amber',
  },
  {
    name: 'K-BIP & Kerala Tourism',
    entity: 'Dept. of Industries & Tourism',
    role: 'Four-Acre Wayside Plazas',
    reg: 'Public Hospitality Hub',
    status: 'Wayside Gateway',
    icon: Award,
    accent: 'cyan',
  },
];

export default function LogoWallSection() {
  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 md:px-12 bg-white text-[#052424] border-b border-slate-200 overflow-hidden select-none">
      
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#05242405_1px,transparent_1px),linear-gradient(to_bottom,#05242405_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Intro Section Header: Prestigious & High-Impact */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-[11px] sm:text-xs font-mono font-bold text-[#052424] mb-4 max-w-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="truncate">[ STATUTORY COOPERATIVE NETWORK • GOVT. OF INDIA ]</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-6xl font-black text-[#052424] tracking-tight uppercase leading-[1.1] sm:leading-[1.08] mb-4 sm:mb-6 break-words">
            Powering the highway corridors <br />
            <span className="text-nex-gradient">behind the brands you know.</span>
          </h2>

          <p className="text-xs sm:text-base text-[#052424]/75 leading-relaxed font-normal">
            Salford Future Highway City standardizes 4-acre world-class wayside mobility infrastructure across Kerala’s 6-lane National Highway 66 — operating under statutory recognition by the <strong className="text-[#052424]">Ministry of Cooperation, Government of India</strong> (Reg: <code className="font-mono text-[11px] sm:text-xs bg-slate-100 px-1.5 py-0.5 rounded border border-slate-300">MSCS/CR/1691/2026</code>) in coordination with national transport, clean energy, and digital tolling authorities.
          </p>
        </div>

        {/* Technical Partner Grid with Terminal Industries Crosshairs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {partners.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={idx}
                className="group relative p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#F8FAFC] border border-slate-200 hover:bg-nex-gradient hover:text-white hover:border-transparent transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-orange-500/25 hover:-translate-y-1 overflow-hidden"
              >
                {/* Terminal Industries Corner Crosshairs (+) */}
                <span className="absolute top-2.5 left-3 text-[11px] font-mono font-light text-slate-300 group-hover:text-white/80 transition-colors select-none">
                  +
                </span>
                <span className="absolute top-2.5 right-3 text-[11px] font-mono font-light text-slate-300 group-hover:text-white/80 transition-colors select-none">
                  +
                </span>
                <span className="absolute bottom-2.5 left-3 text-[11px] font-mono font-light text-slate-300 group-hover:text-white/80 transition-colors select-none">
                  +
                </span>
                <span className="absolute bottom-2.5 right-3 text-[11px] font-mono font-light text-slate-300 group-hover:text-white/80 transition-colors select-none">
                  +
                </span>

                {/* Top Badge & Verified Indicator */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-white/20 border border-slate-200 group-hover:border-white/30 flex items-center justify-center transition-colors shadow-sm">
                      <Icon className="w-6 h-6 text-[#052424] group-hover:text-white transition-colors" />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white group-hover:bg-white/20 text-[#052424] group-hover:text-white border border-slate-200 group-hover:border-white/30 text-[10px] font-mono font-bold tracking-wider uppercase transition-colors">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 group-hover:text-white" />
                      <span>{partner.status}</span>
                    </span>
                  </div>

                  {/* Title & Entity */}
                  <h3 className="text-xl font-bold tracking-tight mb-1 group-hover:text-white transition-colors">
                    {partner.name}
                  </h3>
                  
                  <p className="text-xs font-semibold text-slate-500 group-hover:text-white/80 transition-colors">
                    {partner.entity}
                  </p>

                  <p className="text-xs text-slate-600 group-hover:text-white/90 mt-3 leading-relaxed transition-colors font-sans">
                    {partner.role}
                  </p>
                </div>

                {/* Footer Code Reference */}
                <div className="mt-6 pt-4 border-t border-slate-200 group-hover:border-white/20 flex items-center justify-between text-xs font-mono transition-colors">
                  <span className="text-slate-400 group-hover:text-white/80 text-[11px]">
                    {partner.reg}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#052424] group-hover:text-white font-bold">
                    <span>ALLIANCE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Live Corridor Metric Ribbon below the partner grid */}
        <div className="mt-10 sm:mt-14 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-nex-gradient text-white border border-white/20 shadow-2xl shadow-orange-500/25 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/80">
              NH 66 Corridor Alignment
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white mt-1 font-mono drop-shadow-sm">
              592 <span className="text-xs text-white/80 font-sans">KM</span>
            </span>
            <span className="text-[11px] text-white/90 mt-0.5 font-medium">Continuous 6-Lane Coastal Spine</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/80">
              EV Charging Throughput
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white mt-1 font-mono drop-shadow-sm">
              32 <span className="text-xs text-white/80 font-sans">BAYS</span>
            </span>
            <span className="text-[11px] text-white/90 mt-0.5 font-medium">Simultaneous 350kW DC Fast Charging</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/80">
              Solar Energy Generation
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white mt-1 font-mono drop-shadow-sm">
              450 <span className="text-xs text-white/80 font-sans">KW</span>
            </span>
            <span className="text-[11px] text-white/90 mt-0.5 font-medium">Daily Clean Rooftop Solar Offset</span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/80">
              Statutory Governance
            </span>
            <span className="text-2xl sm:text-3xl font-black text-white mt-1 font-mono drop-shadow-sm">
              100%
            </span>
            <span className="text-[11px] text-white/90 mt-0.5 font-medium">Central Registrar Statutory Compliance</span>
          </div>
        </div>

      </div>
    </section>
  );
}
