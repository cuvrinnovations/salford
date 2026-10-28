'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Clock, ShieldCheck, Sparkles, CheckCircle2, ArrowUpRight, DollarSign, Hammer, Leaf } from 'lucide-react';

const options = [
  { name: '1BHK STUDIO', area: '420 sq.ft', delivery: '30 Days', desc: 'Compact luxury pod for singles & vacation rental' },
  { name: '2BHK FAMILY', area: '780 sq.ft', delivery: '45 Days', desc: 'Full family layout with modular kitchen & dual bath' },
  { name: '3BHK RESIDENCE', area: '1,150 sq.ft', delivery: '60 Days', desc: 'Expansive master suite, balcony deck, and home office' },
  { name: 'LUXURY VILLA', area: '1,600+ sq.ft', delivery: '60 Days', desc: 'Custom dual-capsule architecture with panoramic deck' },
  { name: 'DUPLEX LIVING', area: '1,200 sq.ft', delivery: '50 Days', desc: 'Two-tier vertical modular layout for compact plots' },
  { name: 'WORKER HOUSING', area: 'Modular Units', delivery: '30 Days', desc: 'Standardized ergonomic workforce quarters for campuses' },
];

export default function ModularHomesSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="modular" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-black text-white border-t border-[#1F1F1F] select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#222222] text-[10px] sm:text-xs font-mono text-neutral-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>PROJECT 02 // SALFORD SMART MODULAR HOMES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-tight">
            Factory-built homes. <br />
            Move in within 30 to 60 days.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-xl leading-relaxed">
            Eliminating lengthy construction delays and material waste. Precision-engineered steel capsule homes custom-adapted for Kerala’s climate.
          </p>
        </div>

        {/* Hero Visual Card: 4K Modular Home Pod Photograph */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-[#222222] mb-12 sm:mb-16 bg-[#0B0B0B] group">
          <Image
            src="/assets/salford_smart_modular_home.jpg"
            alt="Salford Smart Modular Home Pod"
            fill
            className="object-cover object-center group-hover:scale-102 transition-transform duration-700 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

          {/* Floating Callout Badges on Image */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">
                PRECISION STEEL ARCHITECTURE
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tight">
                Salford Capsule Pod Villa
              </h3>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="bg-black/80 backdrop-blur-md border border-[#333333] px-3.5 py-1.5 rounded-full text-white">
                ● 30+ YEAR LIFESPAN
              </span>
              <span className="bg-black/80 backdrop-blur-md border border-[#333333] px-3.5 py-1.5 rounded-full text-white">
                ● EARTHQUAKE &amp; WIND RESISTANT
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column: Traditional vs Salford Modular Comparison Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          <div className="lg:col-span-6 rounded-3xl bg-[#0A0A0A] border border-[#222222] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block mb-2">
                TRADITIONAL HOUSING
              </span>
              <h4 className="text-2xl font-bold text-neutral-400 mb-6 uppercase">
                Slow &amp; Wasteful Construction
              </h4>

              <ul className="space-y-4 text-sm text-neutral-400 font-mono">
                <li className="flex items-start gap-3 pb-3 border-b border-[#1A1A1A]">
                  <span className="text-neutral-600">✕</span>
                  <span>12–18 months prolonged construction timeline</span>
                </li>
                <li className="flex items-start gap-3 pb-3 border-b border-[#1A1A1A]">
                  <span className="text-neutral-600">✕</span>
                  <span>High material waste &amp; unpredictable budget overruns</span>
                </li>
                <li className="flex items-start gap-3 pb-3 border-b border-[#1A1A1A]">
                  <span className="text-neutral-600">✕</span>
                  <span>Monsoon weather delays &amp; dampness damage</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neutral-600">✕</span>
                  <span>Unskilled on-site labor &amp; inconsistent finish quality</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-[#0F0F0F] border border-white/20 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="text-xs font-mono text-white uppercase tracking-wider block mb-2 font-bold">
                SALFORD SMART MODULAR
              </span>
              <h4 className="text-2xl font-bold text-white mb-6 uppercase">
                Factory Precision &amp; 30–60 Days Move-In
              </h4>

              <ul className="space-y-4 text-sm text-white font-mono">
                <li className="flex items-start gap-3 pb-3 border-b border-[#262626]">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span><strong>30–60 Days</strong> turnkey installation on-site</span>
                </li>
                <li className="flex items-start gap-3 pb-3 border-b border-[#262626]">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span><strong>Zero waste</strong> factory-controlled precision manufacturing</span>
                </li>
                <li className="flex items-start gap-3 pb-3 border-b border-[#262626]">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span><strong>90% indoor construction</strong> unaffected by rain or climate</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span><strong>80% trained women workforce</strong> with rigorous ISO quality checks</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Modular Options Grid */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
              Available Configurations
            </h3>
            <span className="text-xs font-mono text-neutral-400">
              Custom layouts for Kerala’s climate
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`p-4 rounded-2xl border text-left transition-all duration-150 flex flex-col justify-between ${
                  activeTab === i
                    ? 'bg-white text-black border-white'
                    : 'bg-[#0A0A0A] border-[#222222] text-neutral-300 hover:border-[#383838]'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-mono block mb-1 ${activeTab === i ? 'text-neutral-600' : 'text-neutral-500'}`}>
                    {opt.delivery}
                  </span>
                  <div className="font-bold text-xs uppercase tracking-tight">
                    {opt.name}
                  </div>
                </div>
                <div className={`text-[11px] font-mono mt-3 ${activeTab === i ? 'text-black font-bold' : 'text-neutral-400'}`}>
                  {opt.area}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 p-5 rounded-2xl bg-[#0A0A0A] border border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-neutral-400 block mb-1">
                SELECTED SPECIFICATION: {options[activeTab].name} ({options[activeTab].area})
              </span>
              <p className="text-sm text-white font-medium">
                {options[activeTab].desc} — Turnkey delivery in {options[activeTab].delivery}.
              </p>
            </div>

            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors shrink-0 text-center"
            >
              Inquire This Model
            </a>
          </div>
        </div>

        {/* 4-Step Homebuyer Flow */}
        <div className="pt-12 border-t border-[#1F1F1F]">
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block mb-6">
            [ HOW IT WORKS FOR HOME BUYERS ]
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: '01', title: 'Visit Site & Choose', desc: 'Select your preferred floorplan layout and exterior finish' },
              { step: '02', title: 'Pay Low Token', desc: 'Book your modular home with an accessible low down payment' },
              { step: '03', title: 'Loan Arranged', desc: 'We coordinate end-to-end cooperative home loan support' },
              { step: '04', title: '30–60 Day Move-In', desc: 'Factory manufactured and installed turnkey on your foundation' },
            ].map((step, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#0A0A0A] border border-[#222222]">
                <span className="text-2xl font-black font-mono text-white block mb-2">
                  {step.step}
                </span>
                <h4 className="text-sm font-bold text-white uppercase mb-1">
                  {step.title}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
