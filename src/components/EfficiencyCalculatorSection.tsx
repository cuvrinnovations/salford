'use client';

import { useState } from 'react';
import { Calculator, Zap, Clock, TrendingUp, Leaf, ArrowRight } from 'lucide-react';

export default function EfficiencyCalculatorSection() {
  const [monthlyKm, setMonthlyKm] = useState(1800);
  const [vehicleType, setVehicleType] = useState<'ev' | 'fleet' | 'hybrid'>('ev');

  // Calculations based on NH 66 travel metrics
  const hoursSaved = Math.round((monthlyKm / 200) * 0.95);
  const fuelSavings = Math.round(monthlyKm * (vehicleType === 'fleet' ? 9.5 : 6.8));
  const co2Offset = Math.round(monthlyKm * 0.16);

  return (
    <section className="relative py-28 px-6 sm:px-12 bg-[#080A12] border-b border-white/5 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Highway Travel & Energy Efficiency Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-tight">
            What is highway delay <br />
            <span className="text-nex-gradient">costing your journey?</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Unplanned charging lines, scattered dining stops, and driver fatigue drain time and budget. Calculate what you gain by switching to Salford’s 4-acre zero-wait wayside network on NH 66.
          </p>
        </div>

        {/* 2-Column Calculator Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl glass-card border border-white/10 flex flex-col justify-between">
            <div>
              {/* Vehicle Type Toggle */}
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                Select Journey Profile
              </label>
              <div className="grid grid-cols-3 gap-2.5 mb-8">
                {[
                  { id: 'ev', label: 'Electric SUV / Car' },
                  { id: 'fleet', label: 'Commercial Fleet' },
                  { id: 'hybrid', label: 'Executive Travel' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setVehicleType(type.id as any)}
                    className={`p-3 rounded-2xl text-xs font-bold transition-all text-center border ${
                      vehicleType === type.id
                        ? 'bg-orange-500/20 text-orange-400 border-orange-500/60 shadow-lg shadow-orange-500/10'
                        : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              {/* Monthly Distance Slider */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Monthly Highway Kilometers
                  </span>
                  <span className="text-xl font-extrabold text-white font-mono">
                    {monthlyKm.toLocaleString()} <span className="text-xs text-orange-400">km/mo</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="6000"
                  step="100"
                  value={monthlyKm}
                  onChange={(e) => setMonthlyKm(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#FF9F1C]"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                  <span>300 km</span>
                  <span>3,000 km</span>
                  <span>6,000 km</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs text-slate-400 leading-relaxed font-mono">
              ⚡ Benchmarked against National Highway 66 traditional wayside stops and standard 50kW public EV chargers.
            </div>
          </div>

          {/* Real-time Calculated ROI Output Column */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#121728] via-[#0E121E] to-[#0A0D16] border border-orange-500/30 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {/* Metric 1: Hours Saved */}
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col">
                <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  Transit Time Saved
                </span>
                <span className="text-3xl font-black text-white mt-1 font-mono">
                  {hoursSaved} <span className="text-xs text-orange-400 font-sans">hrs/mo</span>
                </span>
              </div>

              {/* Metric 2: Fuel/Energy Savings */}
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  Est. Cost Saved
                </span>
                <span className="text-3xl font-black text-emerald-400 mt-1 font-mono">
                  ₹{fuelSavings.toLocaleString()}
                </span>
              </div>

              {/* Metric 3: Carbon Offset */}
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
                  <Leaf className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  Clean Solar Offset
                </span>
                <span className="text-3xl font-black text-cyan-300 mt-1 font-mono">
                  {co2Offset} <span className="text-xs text-cyan-400 font-sans">kg CO₂</span>
                </span>
              </div>
            </div>

            {/* Bottom summary and action */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-300 leading-relaxed">
                Save an estimated <strong className="text-white">₹{(fuelSavings * 12).toLocaleString()}</strong> annually while recharging in 18 minutes.
              </div>
              <a
                href="#app"
                className="button-tilt-primary shrink-0 flex items-center gap-2"
              >
                <span>Get Started on NexMile</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
