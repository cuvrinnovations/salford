'use client';

import { ShieldCheck, HeartHandshake, Award, Users, CheckCircle2 } from 'lucide-react';

export default function WomenImpactSection() {
  const pillars = [
    { title: 'Technical Skilling & Training', desc: 'Comprehensive certified training in precision steel assembly, interior joinery, and electrical QC.' },
    { title: 'Safe Indoor Workplace', desc: '90% of construction happens indoors in controlled, dignified, weather-proof manufacturing lines.' },
    { title: 'Equal Opportunity & Leadership', desc: 'From the factory floor to the office desk, women lead production, design, and operations at Salford.' },
    { title: 'Dignity of Work & Wealth Creation', desc: 'Cooperative member ownership providing sustainable long-term livelihoods for Kerala families.' },
  ];

  return (
    <section id="impact" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-black text-white border-t border-[#1F1F1F] select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mb-3">
              [ SOCIAL IMPACT // WOMEN EMPOWERMENT ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              Building More Than Homes. <br />
              Building Lives.
            </h2>
          </div>
          <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
            Salford’s modular manufacturing ecosystem is driven by a pioneering commitment: an 80% women-led production workforce across Kerala.
          </p>
        </div>

        {/* 3-Column Key Numbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0A0A0A] border border-[#222222] flex flex-col justify-between">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-4">
              OUR COMMITMENT
            </span>
            <div>
              <div className="text-5xl sm:text-6xl font-black text-white font-mono tracking-tight mb-2">
                80%
              </div>
              <h3 className="text-base font-bold text-white uppercase mb-1">
                Women Workforce
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Creating specialized skilled careers for women in advanced manufacturing and precision construction.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0A0A0A] border border-[#222222] flex flex-col justify-between">
            <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block mb-4">
              5-YEAR TARGET
            </span>
            <div>
              <div className="text-5xl sm:text-6xl font-black text-white font-mono tracking-tight mb-2">
                3,000
              </div>
              <h3 className="text-base font-bold text-white uppercase mb-1">
                Total Career Opportunities
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-mono">
                800 Direct Manufacturing Jobs • 2,200 Indirect Logistics &amp; Site Assembly Roles.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#0A0A0A] border border-white/20 flex flex-col justify-between shadow-2xl">
            <span className="text-xs font-mono text-white uppercase tracking-wider block mb-4 font-bold">
              LONG-TERM MISSION
            </span>
            <div>
              <div className="text-5xl sm:text-6xl font-black text-white font-mono tracking-tight mb-2">
                5,000
              </div>
              <h3 className="text-base font-bold text-white uppercase mb-1">
                Jobs by 2035
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Transforming Kerala into a global hub for green modular steel fabrication and sustainable housing.
              </p>
            </div>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#0A0A0A] border border-[#222222]">
              <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#262626] flex items-center justify-center mb-3">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase mb-1.5">
                {item.title}
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
