'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { CMSImpact } from '@/lib/cms-store';

const INITIAL_IMPACTS: CMSImpact[] = [
  {
    id: '01',
    badge: 'Workforce Inclusion',
    title: '80% Women Engineering Workforce',
    description:
      'Pioneering inclusive advanced manufacturing by placing certified women technicians and engineers at the helm of CNC robotic cutting, automated frame assembly, and quality assurance.',
    image: '/assets/salford_smart_modular_home.jpg',
    order: 1,
  },
  {
    id: '02',
    badge: 'Vision 2035',
    title: '5,000 Certified Green Jobs',
    description:
      'Building long-term employment corridors across Kerala through technical modular fabrication, renewable supergrid management, and standardized hospitality operations.',
    image: '/assets/twilight_campus.jpg',
    order: 2,
  },
  {
    id: '03',
    badge: 'Circular Ecology',
    title: 'Zero On-Site Construction Waste',
    description:
      'Factory-controlled steel prefabrication eradicates wet concrete runoff, limits neighborhood disruption, and reduces lifecycle building carbon emissions by over 45%.',
    image: '/assets/campus_clean.jpg',
    order: 3,
  },
];

export default function ImpactSection() {
  const [impacts, setImpacts] = useState<CMSImpact[]>(INITIAL_IMPACTS);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data.impacts && Array.isArray(data.impacts) && data.impacts.length > 0) {
          setImpacts(data.impacts);
        }
      })
      .catch((err) => console.debug('Impact CMS fetch fallback:', err));
  }, []);

  return (
    <section id="impact" className="relative bg-black text-white pt-28 pb-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            <span>05.</span> Impact
          </h2>
          <h3 className="section-subtitle">
            Women-Led Precision &bull; Green Industrialization
          </h3>
          <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
            SALFORD translates cooperative principles into tangible social transformation—democratizing advanced manufacturing and highway infrastructure.
          </p>
        </div>

        <div className="the-line my-12" />

        {/* 3 Editorial News / Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {impacts.map((item) => (
            <div
              key={item.id}
              className="group border border-white/10 bg-neutral-950 flex flex-col hover:border-[#ff264a]/50 transition-all duration-400"
            >
              <div className="relative w-full h-52 overflow-hidden bg-neutral-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-3">
                  {item.badge}
                </div>
                <h4 className="font-montserrat text-lg font-black text-white uppercase tracking-tight mb-4">
                  {item.title}
                </h4>
                <p className="font-raleway text-neutral-400 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                  {item.description}
                </p>

                <div className="pt-4 border-t border-white/10">
                  <a
                    href="#contact"
                    className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] hover:text-white transition-colors inline-block"
                  >
                    Partner With Salford &rarr;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
