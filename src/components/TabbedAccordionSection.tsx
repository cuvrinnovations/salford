'use client';

import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import NotchedCard from '@/components/NotchedCard';

const categories = ['Core Infrastructure', 'EV Fast Charging', 'NexMile App', 'Cooperative Trust'];

const faqs: Record<string, Array<{ q: string; a: string }>> = {
  'Core Infrastructure': [
    {
      q: 'What is Salford Future Highway City?',
      a: 'Salford Future Highway City is Kerala’s first standardized network of 4-acre world-class wayside mobility hubs on National Highway 66. It seamlessly integrates high-power 350kW DC EV fast charging, authentic Malabar dining, executive boardroom suites, private snooze pods, and driver welfare amenities.',
    },
    {
      q: 'Where are the Salford campuses located on NH 66?',
      a: 'Salford hubs are strategically placed every 80 to 100 km along the 6-lane National Highway 66 greenfield corridor in Kerala: Kochi Expressway Gateway (KM 430), Thrissur Central (KM 362), Kozhikode Malabar (KM 240), Kannur Coastal (KM 145), and Trivandrum Capital (KM 592).',
    },
    {
      q: 'Can non-EV travelers use Salford Highway Cities?',
      a: 'Yes, absolutely. Salford campuses are built for all highway travelers, families, tourists, and commercial transport drivers. The food courts, executive boardrooms, family snooze pods, and medical trauma centers are open 24/7.',
    },
  ],
  'EV Fast Charging': [
    {
      q: 'What charging speeds are available at Salford EV bays?',
      a: 'Every hub is equipped with ultra-fast liquid-cooled DC fast chargers ranging from 150kW to 350kW. Compatible with CCS2 and GB/T standards, modern electric SUVs and cars can charge from 10% to 80% in approximately 18 minutes.',
    },
    {
      q: 'Can I reserve a charging bay in advance to avoid waiting?',
      a: 'Yes. Through the NexMile super-app, travelers can reserve a charging dispenser up to 45 minutes before arrival. Your slot is guaranteed and protected by automated barrier access.',
    },
    {
      q: 'Where does the energy come from?',
      a: 'Salford campuses are powered by a 100% clean solar microgrid with high-capacity battery energy storage systems (BESS) and green wheeling through KSEB, ensuring zero-emission mobility.',
    },
  ],
  'NexMile App': [
    {
      q: 'What features does the NexMile super-app provide?',
      a: 'NexMile is your highway copilot: real-time live bay availability, instant slot pre-booking, pre-ordering highway meals so they are hot upon arrival, contactless boardroom pod unlocks, and automated FastTag RFID billing.',
    },
    {
      q: 'How does FastTag RFID payment work at Salford?',
      a: 'Your vehicle’s existing National FastTag RFID tag is recognized at entry and exit gates. Charging, dining, and micro-stay bookings can be charged directly to your FastTag wallet or integrated digital payments with zero cash delays.',
    },
  ],
  'Cooperative Trust': [
    {
      q: 'Who develops and manages Salford Future Highway City?',
      a: 'Salford is promoted by the Salford Multi-State Housing and Construction Cooperative Society Limited, registered under the Multi-State Co-operative Societies Act, 2002 with the Central Registrar of Cooperative Societies, Ministry of Cooperation, Government of India (Reg: MSCS/CR/1691/2026).',
    },
    {
      q: 'What is Salford’s commercial driver welfare initiative?',
      a: 'Long-haul commercial truck drivers are provided free air-conditioned rest quarters, clean sanitised washrooms, drinking water, and routine health checkups to combat highway fatigue and improve road safety across Kerala.',
    },
  ],
};

export default function TabbedAccordionSection() {
  const [activeCategory, setActiveCategory] = useState('Core Infrastructure');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-8 lg:px-12 bg-[#06070B] text-white border-b border-white/5 overflow-hidden select-none">
      
      {/* Background Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header: Dark Technical Typography */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase leading-tight break-words">
            Here are the most common questions <br />
            <span className="text-nex-gradient">teams ask about Salford.</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(0);
              }}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                activeCategory === cat
                  ? 'bg-orange-500 text-black border-orange-400 shadow-lg shadow-orange-500/20 scale-105'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion Items List with NotchedCard Styling */}
        <div className="space-y-4">
          {faqs[activeCategory].map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <NotchedCard
                key={idx}
                variant={isOpen ? 'gradient' : 'dark'}
                glowColor="amber"
                showLineAnimation={isOpen}
                asButton={false}
                className="overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-4 sm:p-6 sm:p-7 flex items-center justify-between gap-3 sm:gap-4 text-white"
                >
                  <span className={`text-sm sm:text-base lg:text-lg font-bold leading-snug transition-colors ${isOpen ? 'text-white' : 'text-slate-200'}`}>
                    {faq.q}
                  </span>
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? 'bg-black text-white border-white/20 shadow-md'
                        : 'bg-white/10 text-slate-300 border-white/20'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-7 sm:pb-7 text-xs sm:text-sm text-white/95 font-medium leading-relaxed border-t border-white/20 pt-3 sm:pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </NotchedCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
