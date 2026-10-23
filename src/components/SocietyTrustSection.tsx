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
    <section id="governance" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#080A12] border-t border-white/5 overflow-hidden">
      
      {/* Background Subtle Flare */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[500px] bg-amber-500/10 rounded-full blur-[170px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Institutional Governance & Trust</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Backed By National <br />
            <span className="text-nex-gradient">Cooperative Excellence</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Salford Future Highway City is developed and stewarded by the Salford Multi-State Housing and Construction Cooperative Society Limited — building enduring public utility infrastructure with uncompromising transparency.
          </p>
        </div>

        {/* Official Statutory Seal Card */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 mb-12 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
            
            <div className="flex items-center gap-6">
              {/* Gold Emblem Representation */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-300 p-1 shrink-0 shadow-xl shadow-amber-500/20 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#0D101A] flex flex-col items-center justify-center text-center p-2 border border-amber-400/40">
                  <Award className="w-7 h-7 sm:w-8 sm:h-8 text-amber-400" />
                  <span className="text-[8px] font-mono font-bold text-amber-300 mt-0.5">MSCS INDIA</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-amber-400 font-semibold tracking-wider uppercase">
                  Government of India Statutory Recognition
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  Salford Multi-State Housing and Construction Cooperative Society Limited
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-mono mt-1">
                  Registration Certificate: <span className="text-white font-bold">MSCS/CR/1691/2026</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 font-mono">
                Multi-State Jurisdiction: Kerala & Regional
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                ✓ Central Audit Compliant
              </div>
            </div>

          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-card border border-white/10 hover:border-orange-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                    {pillar.reg}
                  </span>
                  <h4 className="text-base font-bold text-white mt-1 mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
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
