'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, CheckCircle2 } from 'lucide-react';

interface WorkItem {
  id: string;
  title: string;
  tag: string;
  subtitle: string;
  category: 'highway' | 'modular';
  image: string;
  description: string;
  specs: string[];
}

const INITIAL_WORKS: WorkItem[] = [
    {
      id: '01',
      title: 'Capsule Modular Pod',
      tag: 'Modular Homes &bull; Factory Build',
      subtitle: 'Precision Galvanized Steel • 30–60 Days',
      category: 'modular',
      image: '/assets/salford_smart_modular_home.jpg',
      description:
        'Robotic factory-calibrated structural steel capsule pod. Precision climate-controlled prefabrication delivering luxury panoramic living with zero on-site construction waste.',
      specs: [
        'Galvanized High-Tensile Steel Structure',
        'Move-in Ready in 30 to 60 Days',
        '80% Women-Led Engineering & Welding',
        'Triple-Glazed Thermal Acoustical Glass',
      ],
    },
    {
      id: '02',
      title: 'Central Highway Plaza',
      tag: 'Highway City &bull; 4-Acre Campus',
      subtitle: 'Standardized Transit Boulevard • NH-66',
      category: 'highway',
      image: '/assets/twilight_campus.jpg',
      description:
        '4-acre standardized highway wayside campus on Kerala NH-66 corridor. Designed for passenger renewal with illuminated boulevards, family recreation, and 24/7 security.',
      specs: [
        'Standardized 4.0-Acre Modular Footprint',
        'Direct NH-66 Acceleration Deceleration Lanes',
        'Integrated 24/7 CCTV & Security Command',
        'Illuminated Pedestrian Green Trails',
      ],
    },
    {
      id: '03',
      title: '350kW EV Supergrids',
      tag: 'Highway City &bull; Clean Energy',
      subtitle: 'Ultra-Fast Multi-Bay Charging • Liquid Cooled',
      category: 'highway',
      image: '/assets/ev_charging_hub.jpg',
      description:
        'High-voltage DC fast charging hubs capable of powering commercial haulers and passenger EVs from 10% to 80% in under 18 minutes, reserved seamlessly via NexMile app.',
      specs: [
        '350kW Liquid-Cooled Heavy CCS2 Dispensers',
        'Dynamic Multi-Vehicle Power Balancing',
        'Automated Slot Booking via NexMile App',
        'Dedicated Commercial Freight Charging Bays',
      ],
    },
    {
      id: '04',
      title: 'Executive Suites & Cowork',
      tag: 'Highway City &bull; Business Hub',
      subtitle: 'Acoustic Isolation • Gigabit Fiber',
      category: 'highway',
      image: '/assets/meeting_room.jpg',
      description:
        'Soundproofed meeting cubicles, digital nomad workstations, and conference facilities built for executive travelers managing enterprise business on the road.',
      specs: [
        'Dedicated 1Gbps Redundant Optical Fiber',
        'Private Video Conferencing Studios',
        'Smart Access Keycard Integration',
        'Silent Acoustic Engineering (STC 50+)',
      ],
    },
    {
      id: '05',
      title: 'Rest Suites & Snooze Pods',
      tag: 'Highway City &bull; Overnight Rest',
      subtitle: 'Driver Rejuvenation • Zero Fatigue',
      category: 'highway',
      image: '/assets/salford_dormitory_interior.jpg',
      description:
        'Air-conditioned private sleep capsules, premium sound-dampened family suites, and transit dormitories designed to eliminate highway fatigue and restore alertness.',
      specs: [
        'Individual Climate & Ambient Lighting Control',
        'Hospital-Grade HEPA Air Filtration',
        'Flexible 2-Hour to Overnight Booking Slots',
        'Luggage Lockers & Rest Linen Sanitization',
      ],
    },
    {
      id: '06',
      title: 'Aviation Vertiport',
      tag: 'Highway City &bull; Drone & Aviation',
      subtitle: 'eVTOL & Air Ambulance Landing Pad • Rooftop',
      category: 'highway',
      image: '/assets/salford_helipad.jpg',
      description:
        'Engineered rooftop helipad and autonomous drone vertiport enabling rapid medical transit, organ logistics, and next-generation regional air taxi connections.',
      specs: [
        'DGCA-Compliant Reinforced Rooftop Pad',
        'Emergency Air-Ambulance Evacuation Ready',
        'Heavy-Lift Medical Logistics Drone Port',
        'Automated Perimeter Weather Instrumentation',
      ],
    },
    {
      id: '07',
      title: 'Sanitation Architecture',
      tag: 'Highway City &bull; Sanitation Standards',
      subtitle: 'Touchless Hygiene • Luxury Dressing Suites',
      category: 'highway',
      image: '/assets/salford_modern_washroom.jpg',
      description:
        'Hospital-grade contactless sanitation suites, dedicated baby-care stations, shower booths, and barrier-free universal access exceeding international airport standards.',
      specs: [
        '100% Contactless Sensor Faucets & Flushers',
        'Private Heated Shower & Dressing Cubicles',
        'Dedicated Sanitary Napkin Vending & Disposal',
        'ADA-Compliant Wheelchair Accessibility',
      ],
    },
    {
      id: '08',
      title: 'Kids & Community Park',
      tag: 'Highway City &bull; Recreation & Dining',
      subtitle: 'Open Green Spaces • Safe Play Enclosures',
      category: 'highway',
      image: '/assets/salford_kids_play_area.jpg',
      description:
        'Landscaped outdoor zones, age-appropriate children playgrounds, pet relief lawns, and shaded walking paths integrated directly with Malabar heritage dining pavilions.',
      specs: [
        'Impact-Absorbing Rubberized Flooring',
        'Safe Fenced Enclosures with Shaded Canopy',
        'Adjoining Open-Air Food Court Boulevards',
        'Native Kerala Flora Landscaping',
      ],
    },
  ];

export default function WorksSection() {
  const [works, setWorks] = useState<WorkItem[]>(INITIAL_WORKS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'highway' | 'modular'>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data.projects && Array.isArray(data.projects) && data.projects.length > 0) {
          setWorks(data.projects.map((p: {
            id: string;
            title: string;
            tag: string;
            subtitle?: string;
            category: 'all' | 'highway' | 'modular';
            image: string;
            description: string;
            specs: string[];
          }) => ({
            id: p.id,
            title: p.title,
            tag: p.tag,
            subtitle: p.subtitle || '',
            category: p.category || 'modular',
            image: p.image,
            description: p.description,
            specs: p.specs || [],
          })));
        }
      })
      .catch((err) => console.debug('Works CMS fetch fallback:', err));
  }, []);

  const filteredWorks =
    activeFilter === 'all'
      ? works
      : works.filter((work) => work.category === activeFilter);

  return (
    <section id="works" className="relative bg-black text-white pt-28 pb-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-16 text-center">
        {/* Section Heading */}
        <h2 className="section-heading">
          <span>04.</span> Works
        </h2>
        <h3 className="section-subtitle">
          Highway Cities &bull; Smart Modular Homes
        </h3>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center space-x-6 mt-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`font-montserrat text-xs uppercase tracking-[0.2em] font-bold transition-all pb-1 border-b ${
              activeFilter === 'all'
                ? 'text-[#ff264a] border-[#ff264a]'
                : 'text-neutral-500 border-transparent hover:text-white'
            }`}
          >
            All Works
          </button>
          <button
            onClick={() => setActiveFilter('highway')}
            className={`font-montserrat text-xs uppercase tracking-[0.2em] font-bold transition-all pb-1 border-b ${
              activeFilter === 'highway'
                ? 'text-[#ff264a] border-[#ff264a]'
                : 'text-neutral-500 border-transparent hover:text-white'
            }`}
          >
            Highway City
          </button>
          <button
            onClick={() => setActiveFilter('modular')}
            className={`font-montserrat text-xs uppercase tracking-[0.2em] font-bold transition-all pb-1 border-b ${
              activeFilter === 'modular'
                ? 'text-[#ff264a] border-[#ff264a]'
                : 'text-neutral-500 border-transparent hover:text-white'
            }`}
          >
            Modular Homes
          </button>
        </div>

        <div className="the-line my-12" />
      </div>

      {/* Works Cards Grid in Editorial Magazine Style */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work) => (
            <div
              key={work.id}
              className="group border border-white/10 bg-[#121212] flex flex-col hover:border-[#ff264a]/60 transition-all duration-500 overflow-hidden"
            >
              {/* Image Container with Smooth Zoom on Hover */}
              <div className="relative w-full h-56 md:h-64 overflow-hidden bg-neutral-900">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
              </div>

              {/* Figcaption / Content Block */}
              <div className="p-8 flex flex-col flex-grow text-center bg-[#121212]">
                {/* Category / Date Tag */}
                <div
                  className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-3"
                  dangerouslySetInnerHTML={{ __html: work.tag }}
                />

                {/* Card Title in Salford Crimson */}
                <h4 className="font-montserrat text-xl font-extrabold text-[#ff264a] uppercase tracking-tight mb-2">
                  {work.title}
                </h4>

                {/* Subtitle in Clean White */}
                <h3 className="font-montserrat text-xs uppercase tracking-wider text-white mb-4">
                  {work.subtitle}
                </h3>

                {/* Hairline Divider */}
                <div className="w-12 h-[1px] bg-white/20 mx-auto mb-4" />

                {/* Description Paragraph */}
                <p className="font-raleway text-neutral-400 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                  {work.description}
                </p>

                {/* Signature Architectural Corner-Brackets Button */}
                <div className="the-button-wrapper mt-auto pt-2">
                  <button
                    onClick={() => setSelectedWork(work)}
                    className="the-button"
                  >
                    <span>View Specs</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Full Technical Specifications */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#121212] border border-[#ff264a]/50 p-6 md:p-10 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedWork(null)}
              className="absolute top-4 right-4 text-white hover:text-[#ff264a] p-2 transition-colors"
              aria-label="Close modal"
            >
              <X size={26} />
            </button>

            {/* High-Res Visual */}
            <div className="relative w-full h-[280px] md:h-[420px] mb-6 overflow-hidden bg-black border border-white/10">
              <Image
                src={selectedWork.image}
                alt={selectedWork.title}
                fill
                className="object-contain"
              />
            </div>

            {/* Header Details */}
            <div className="text-center mb-6">
              <span
                className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-2"
                dangerouslySetInnerHTML={{ __html: selectedWork.tag }}
              />
              <h3 className="font-montserrat text-2xl md:text-3xl font-black uppercase text-white tracking-tight mb-2">
                {selectedWork.title}
              </h3>
              <p className="font-raleway text-xs uppercase tracking-widest text-neutral-400 mb-4">
                {selectedWork.subtitle}
              </p>
              <p className="font-raleway text-neutral-300 text-sm max-w-2xl mx-auto leading-relaxed">
                {selectedWork.description}
              </p>
            </div>

            {/* Technical Specifications Bento */}
            <div className="border-t border-white/10 pt-6 mt-6">
              <h4 className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-4 text-center">
                Technical Highlights &amp; Compliance
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {selectedWork.specs.map((spec, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-3 p-3 bg-neutral-900/60 border border-white/5 text-xs text-neutral-200 font-raleway"
                  >
                    <CheckCircle2 size={16} className="text-[#ff264a] flex-shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Button */}
            <div className="the-button-wrapper mt-8 text-center">
              <button
                onClick={() => setSelectedWork(null)}
                className="the-button"
              >
                <span>Close Window</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
