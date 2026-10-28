'use client';

import { Quote } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-black text-white pt-28 pb-20 px-6 md:px-12 z-20">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            <span>01.</span> About
          </h2>
          <h3 className="section-subtitle">
            National Cooperative Enterprise &bull; Reg: MSCS/CR/1691/2026
          </h3>
        </div>

        {/* Large Testimonial / Manifesto Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex justify-center mb-6">
            <Quote size={40} className="text-[#ff264a]" />
          </div>

          <p className="font-montserrat text-lg md:text-2xl font-light leading-relaxed text-neutral-200 tracking-wide mb-8">
            Salford Multi-State Housing and Construction Cooperative Society Limited engineers India&apos;s next-generation infrastructure—pioneering ultra-fast highway supergrids and precision factory-built modular architecture.
          </p>

          <div className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold">
            &mdash; Salford Central Command &bull; Ministry of Cooperation, Govt. of India
          </div>
        </div>

        {/* Central Vertical Line */}
        <div className="the-line my-12" />

        {/* Two Flagship Undertakings Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-4xl mx-auto text-neutral-300 font-raleway text-sm md:text-base leading-relaxed">
          <div>
            <h4 className="font-montserrat text-lg font-bold text-white tracking-wider uppercase mb-3 border-b border-white/20 pb-2">
              Project 01 &bull; Highway City
            </h4>
            <p className="mb-4">
              Standardized 4-acre highway wayside cities engineered along Kerala&apos;s National Highway 66 corridor. Providing heavy 350kW DC EV supercharging, executive business boardrooms, rest suites, snooze pods, and rooftop vertiports.
            </p>
            <a
              href="#services"
              className="font-montserrat text-xs uppercase tracking-widest text-[#ff264a] border-b border-[#ff264a] hover:text-white hover:border-white transition-colors inline-block"
            >
              Explore Highway Plazas &rarr;
            </a>
          </div>

          <div>
            <h4 className="font-montserrat text-lg font-bold text-white tracking-wider uppercase mb-3 border-b border-white/20 pb-2">
              Project 02 &bull; Modular Homes
            </h4>
            <p className="mb-4">
              Next-generation precision steel capsule homes fabricated in climate-controlled robotic factories. Move-in ready in 30 to 60 days with zero on-site waste, engineered by a pioneering 80% women technical workforce.
            </p>
            <a
              href="#services"
              className="font-montserrat text-xs uppercase tracking-widest text-[#ff264a] border-b border-[#ff264a] hover:text-white hover:border-white transition-colors inline-block"
            >
              Explore Modular Architecture &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
