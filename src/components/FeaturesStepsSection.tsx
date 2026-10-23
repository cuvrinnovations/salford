'use client';

import { useState } from 'react';
import { CheckCircle2, ChevronRight, Zap, Shield, Utensils, Smartphone } from 'lucide-react';
import NotchedCard from '@/components/NotchedCard';

const steps = [
  {
    num: '01',
    label: 'PREDICTIVE INTAKE',
    title: 'Predictive Bay Reservation & Telemetry',
    description:
      'NexMile synchronizes with vehicle telemetry up to 45 minutes ahead. A dedicated 350kW ultra-fast DC bay is automatically locked and queued for your arrival.',
    stats: ['0 Min Wait Time', '100% Slot Guarantee', 'Dynamic Route Routing'],
    icon: Zap,
    metric: '18 MIN TOP-UP',
    glowColor: 'amber' as const,
  },
  {
    num: '02',
    label: 'AUTOMATED ACCESS',
    title: 'Contactless RFID FastTag Ingress',
    description:
      'Zero-stop barrier clearance powered by national FastTag RFID sensors. High-speed electronic guidance routes your car directly to your reserved bay.',
    stats: ['< 2 Sec Ingress', 'Zero Roll-Down Windows', 'Automated Plate Recognition'],
    icon: Shield,
    metric: 'SUB-2 SEC GATE',
    glowColor: 'emerald' as const,
  },
  {
    num: '03',
    label: 'RE-ENERGIZE & DINE',
    title: '18-Minute 350kW Top-Up & Malabar Dining',
    description:
      'While your EV battery recharges from 10% to 80% in 18 minutes on clean solar power, your pre-ordered Malabar meal is waiting hot at your reserved table.',
    stats: ['Up to 350 kW Power', 'Zero Dining Delay', 'Executive Boardroom Pods'],
    icon: Utensils,
    metric: '350 KW DC PEAK',
    glowColor: 'cyan' as const,
  },
  {
    num: '04',
    label: 'SEAMLESS DEPARTURE',
    title: 'Instant Exit & Consolidated Cloud Invoicing',
    description:
      'Depart effortlessly without visiting a cash counter. All charging, culinary dining, and micro-stay charges are automatically billed to your corporate or family FastTag account.',
    stats: ['Automated FastTag Debit', 'Itemized GST Invoices', '24/7 SOS Corridor Care'],
    icon: Smartphone,
    metric: 'AUTO FASTTAG',
    glowColor: 'amber' as const,
  },
];

export default function FeaturesStepsSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative py-28 px-6 sm:px-12 bg-white text-[#052424] border-b border-slate-200 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header: Crisp White Background */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#052424]/60 font-semibold mb-3 block">
            [ AUTONOMOUS HIGHWAY ORCHESTRATION ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#052424] tracking-tight uppercase leading-tight">
            Orchestrate Highway Execution <br />
            <span className="text-nex-gradient">From Approach To Departure</span>
          </h2>
          <p className="mt-4 text-[#052424]/70 text-sm sm:text-base leading-relaxed">
            Eliminate traditional rest stop congestion. Salford connects vehicle navigation, charging dispensers, dining kitchens, and gate access into one frictionless system.
          </p>
        </div>

        {/* 2-Column: Left Step Selector on White, Right NotchedCard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Step Selector List with Clean Underline Fields (Matching Screenshot) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex items-center justify-between ${
                    isActive
                      ? 'bg-[#052424] text-white border-[#052424] shadow-xl scale-[1.02]'
                      : 'bg-[#F8FAFC] hover:bg-slate-100 text-[#052424] border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-2xl font-black font-mono transition-colors ${
                        isActive ? 'text-orange-400' : 'text-slate-400'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div>
                      <span
                        className={`text-[10px] font-mono tracking-widest uppercase block ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {step.label}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold tracking-tight">
                        {step.title}
                      </h4>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 transition-transform ${
                      isActive ? 'rotate-90 text-orange-400' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Card with Signature NotchedCard Silhouette */}
          <div className="lg:col-span-7">
            <NotchedCard
              glowColor={steps[activeStep].glowColor}
              showLineAnimation={true}
              className="h-full"
            >
              <div className="p-8 sm:p-12 flex flex-col justify-between h-full min-h-[460px]">
                
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-orange-400 font-mono text-xs font-bold uppercase tracking-wider">
                      Step {steps[activeStep].num} • {steps[activeStep].label}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      ● {steps[activeStep].metric}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                    {steps[activeStep].title}
                  </h3>

                  <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
                    {steps[activeStep].description}
                  </p>
                </div>

                {/* Step Stats and Metrics Grid */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                  {steps[activeStep].stats.map((stat, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-xl bg-white/[0.08] border border-white/15 text-xs font-mono text-white flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{stat}</span>
                    </span>
                  ))}
                </div>

              </div>
            </NotchedCard>
          </div>

        </div>

      </div>
    </section>
  );
}
