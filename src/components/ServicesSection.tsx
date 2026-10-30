'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { CMSDivision } from '@/lib/cms-store';

const INITIAL_DIVISIONS: CMSDivision[] = [
  {
    id: '01',
    title: 'Highway Supergrid Plazas',
    subtitle: 'Project 01 &bull; 4-Acre Corridor Hubs',
    description:
      'Standardized 4-acre smart wayside cities along the National Highway 66 spine. Delivering 350kW DC ultra-fast electric vehicle supergrids, executive suites, snooze pods, family transit diners, and emergency aerial vertiports.',
    image: '/assets/ev_charging_hub.jpg',
    linkText: 'View Infrastructure',
    linkHref: '#works',
    order: 1,
  },
  {
    id: '02',
    title: 'Smart Modular Homes',
    subtitle: 'Project 02 &bull; Factory Precision Architecture',
    description:
      'Precision-engineered steel capsule homes constructed inside state-of-the-art robotic manufacturing plants. 30 to 60-day rapid delivery, zero on-site construction waste, fully insulated, earthquake resistant, led by an 80% women engineering workforce.',
    image: '/assets/salford_smart_modular_home.jpg',
    linkText: 'Explore Modular Models',
    linkHref: '#works',
    order: 2,
  },
  {
    id: '03',
    title: 'NexMile Transit Platform',
    subtitle: 'Digital Mobility Super-App Ecosystem',
    description:
      'Integrated digital mobility application powering real-time EV charger queuing, snooze pod access, meeting room booking, food pre-ordering, and transparent cooperative member equity verification across all highway nodes.',
    image: '/assets/meeting_room.jpg',
    linkText: 'Learn About NexMile',
    linkHref: '#contact',
    order: 3,
  },
];

export default function ServicesSection() {
  const [divisions, setDivisions] = useState<CMSDivision[]>(INITIAL_DIVISIONS);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data.divisions && Array.isArray(data.divisions) && data.divisions.length > 0) {
          setDivisions(data.divisions);
        }
      })
      .catch((err) => console.debug('Divisions CMS fetch fallback:', err));
  }, []);

  return (
    <section id="services" className="relative bg-black text-white pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-20">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            <span>03.</span> Divisions
          </h2>
          <h3 className="section-subtitle">
            Infrastructure &bull; Modular Living &bull; Digital Mobility
          </h3>
          <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
            SALFORD harmonizes large-scale civil engineering, automated modular prefabrication, and digital infrastructure under sovereign cooperative governance.
          </p>
        </div>

        <div className="the-line my-12" />
      </div>

      {/* Alternating Service Blocks */}
      <div className="w-full">
        {divisions.map((item, index) => {
          const isReverse = index % 2 !== 0;
          return (
            <div
              key={item.id}
              className={`flex flex-col ${
                isReverse ? 'md:flex-row-reverse' : 'md:flex-row'
              } min-h-[460px] border-t border-b border-white/10`}
            >
              {/* Image Column */}
              <div className="w-full md:w-1/2 relative min-h-[340px] md:min-h-[460px] overflow-hidden bg-neutral-900">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 hover:bg-black/10 transition-colors" />
              </div>

              {/* Content Column */}
              <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-20 bg-black">
                <div className="max-w-md text-center md:text-left">
                  <span
                    className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-2"
                    dangerouslySetInnerHTML={{ __html: item.subtitle }}
                  />
                  <h4 className="font-montserrat text-2xl lg:text-3xl font-extrabold text-white uppercase tracking-tight mb-6">
                    {item.title}
                  </h4>
                  <p className="font-raleway text-neutral-300 text-sm leading-relaxed mb-8">
                    {item.description}
                  </p>

                  <div className="the-button-wrapper inline-block">
                    <a href={item.linkHref} className="the-button">
                      <span>{item.linkText}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
