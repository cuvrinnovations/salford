'use client';

import { ShieldCheck, Award, FileText, Users, Scale, Leaf, HeartHandshake } from 'lucide-react';

const pillars = [
  {
    icon: Scale,
    title: 'Statutory Multi-State Authority',
    reg: 'MSCS/CR/1691/2026',
    description:
      'Registered under the Multi-State Co-operative Societies Act, 2002 with the Central Registrar of Cooperative Societies, Ministry of Cooperation, Government of India.',
  },
  {
    icon: Leaf,
    title: 'Zero-Emission Green Transit',
    reg: '100% Solar Offset',
    description:
      'Every Salford campus incorporates high-yield rooftop solar generation and battery energy storage (BESS) to power high-speed EV chargers with clean green electrons.',
  },
  {
    icon: HeartHandshake,
    title: 'Driver Welfare & Road Safety',
    reg: 'Zero-Cost Driver Care',
    description:
      'Providing dignified, air-conditioned rest quarters, free clean washrooms, and routine health checkups for long-haul commercial transport drivers to combat highway fatalities.',
  },
  {
    icon: Users,
    title: 'Cooperative Economic Empowerment',
    reg: 'Community First',
    description:
      'Direct sourcing from local Kerala agricultural cooperatives, dairy unions, and regional artisans to supply farm-fresh ingredients to all Salford food plazas.',
  },
];

export default function SocietyTrustSection() {
  return (
    <section id="governance" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white text-[#052424] border-b border-slate-200 overflow-hidden select-none">
      
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#05242405_1px,transparent_1px),linear-gradient(to_bottom,#05242405_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header: Crisp White Background with Dark Technical Typography */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-[#052424] font-mono text-xs uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Institutional Governance & Trust</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#052424] tracking-tight uppercase leading-tight break-words">
            Backed By National <br />
            <span className="text-nex-gradient">Cooperative Excellence</span>
          </h2>
          <p className="mt-4 text-[#052424]/70 text-sm sm:text-base leading-relaxed">
            Salford Future Highway City is developed and stewarded by the Salford Multi-State Housing and Construction Cooperative Society Limited — building enduring public utility infrastructure with uncompromising transparency.
          </p>
        </div>

        {/* Official Statutory Seal Card */}
        <div className="bg-[#F8FAFC] rounded-2xl sm:rounded-3xl p-5 sm:p-10 border border-slate-200 mb-10 sm:mb-12 relative overflow-hidden shadow-sm">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8 justify-between">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              {/* Gold Emblem Representation */}
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-300 p-1 shrink-0 shadow-xl shadow-amber-500/10 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center text-center p-2 border border-amber-400/40">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600" />
                  <span className="text-[7px] sm:text-[8px] font-mono font-bold text-amber-700 mt-0.5">MSCS INDIA</span>
                </div>
              </div>

              <div>
                <p className="text-[11px] sm:text-xs font-mono text-amber-700 font-semibold tracking-wider uppercase">
                  Government of India Statutory Recognition
                </p>
                <h3 className="text-lg sm:text-2xl font-bold text-[#052424] mt-1 break-words">
                  Salford Multi-State Housing and Construction Cooperative Society Limited
                </h3>
                <p className="text-xs sm:text-sm text-[#052424]/70 font-mono mt-1 break-words">
                  Registration Certificate: <span className="text-[#052424] font-bold">MSCS/CR/1691/2026</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
              <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white border border-slate-200 text-[11px] sm:text-xs text-[#052424] font-mono">
                Multi-State Jurisdiction: Kerala & Regional
              </div>
              <div className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] sm:text-xs font-mono font-bold">
                ✓ Central Audit Compliant
              </div>
            </div>

          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-orange-500/40 transition-all shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-orange-600 flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-[#052424]/60 uppercase tracking-wider">
                    {pillar.reg}
                  </span>
                  <h4 className="text-base font-bold text-[#052424] mt-1 mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#052424]/75 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
