'use client';

import { ShieldCheck, Zap, Landmark, Award, Cpu, Radio } from 'lucide-react';

const partners = [
  {
    name: 'Govt. of India',
    role: 'Statutory MSCS Authority',
    reg: 'MSCS/CR/1691/2026',
    icon: Landmark,
  },
  {
    name: 'NHAI Greenfield',
    role: 'National Highway 66 Alignment',
    reg: 'Kerala Coastal Spine',
    icon: ShieldCheck,
  },
  {
    name: 'NPCI FastTag',
    role: 'Contactless RFID Gate Access',
    reg: 'Sub-Second Ingress',
    icon: Radio,
  },
  {
    name: 'BEE India',
    role: 'Green Energy Certification',
    reg: 'Zero-Emission Wayside',
    icon: Zap,
  },
  {
    name: 'KSEB Solar Grid',
    role: 'Clean Wheeling Power',
    reg: '450 kW Daily Solar',
    icon: Cpu,
  },
  {
    name: 'Kerala Tourism / K-BIP',
    role: 'Hospitality Infrastructure',
    reg: 'Four-Acre Wayside Hub',
    icon: Award,
  },
];

export default function LogoWallSection() {
  return (
    <section className="relative py-20 px-6 sm:px-12 bg-[#06070B] border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Intro Tagline matching Terminal Industries logo-grid-wrapper */}
        <p className="text-center font-mono text-xs uppercase tracking-widest text-slate-400 mb-10">
          Powering the highway corridors behind the brands you know
        </p>

        {/* Technical Partner Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={idx}
                className="group relative p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-orange-500/40 hover:bg-white/[0.06] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-5 h-5 text-slate-400 group-hover:text-orange-400 transition-colors" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600 group-hover:bg-orange-400 transition-colors" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight group-hover:text-orange-400 transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                    {partner.role}
                  </p>
                  <p className="text-[9px] font-mono text-slate-400 mt-2 tracking-wider">
                    {partner.reg}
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
