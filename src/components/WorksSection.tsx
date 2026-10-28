'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

interface WorkItem {
  id: string;
  title: string;
  category: 'highway' | 'modular';
  categoryLabel: string;
  image: string;
  description: string;
}

export default function WorksSection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'highway' | 'modular'>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const works: WorkItem[] = [
    {
      id: '01',
      title: 'Smart Modular Capsule Pod',
      category: 'modular',
      categoryLabel: 'Modular Homes &bull; Factory Build',
      image: '/assets/salford_smart_modular_home.jpg',
      description:
        'Robotic factory-fabricated steel modular capsule pod. 30–60 day turn-key installation with luxury panoramic glazing and zero site waste.',
    },
    {
      id: '02',
      title: 'Central Highway Plaza',
      category: 'highway',
      categoryLabel: 'Highway City &bull; 4-Acre Campus',
      image: '/assets/twilight_campus.jpg',
      description:
        'Flagship architectural campus layout on Kerala NH-66 featuring illuminated transit plazas, landscaped boulevards, and pedestrian zones.',
    },
    {
      id: '03',
      title: '350kW DC EV Superchargers',
      category: 'highway',
      categoryLabel: 'Highway City &bull; Clean Supergrid',
      image: '/assets/ev_charging_hub.jpg',
      description:
        'Ultra-fast multi-vehicle DC charging bays equipped with smart liquid-cooled cables and automated slot reservation via NexMile.',
    },
    {
      id: '04',
      title: 'Executive Boardroom & Cowork',
      category: 'highway',
      categoryLabel: 'Highway City &bull; Business Suites',
      image: '/assets/meeting_room.jpg',
      description:
        'Acoustically isolated high-speed conference rooms and digital nomad workspaces for business travelers on the move.',
    },
    {
      id: '05',
      title: 'Rest Suites & Snooze Pods',
      category: 'highway',
      categoryLabel: 'Highway City &bull; Overnight Rest',
      image: '/assets/salford_dormitory_interior.jpg',
      description:
        'Modern, hygienic private snooze cubicles and air-conditioned suites ensuring driver rejuvenation and zero highway fatigue.',
    },
    {
      id: '06',
      title: 'Emergency Rooftop Vertiport',
      category: 'highway',
      categoryLabel: 'Highway City &bull; Drone & Aviation',
      image: '/assets/salford_helipad.jpg',
      description:
        'Dedicated certified rooftop helipad and eVTOL drone launchpad for rapid emergency medical transit and regional aerial logistics.',
    },
    {
      id: '07',
      title: 'Architectural Washroom Suites',
      category: 'highway',
      categoryLabel: 'Highway City &bull; Sanitation Standards',
      image: '/assets/salford_modern_washroom.jpg',
      description:
        'Hospital-grade contactless touchpoints, luxury vanity counters, baby-care pods, and universally accessible facilities.',
    },
    {
      id: '08',
      title: 'Recreational Green Arena',
      category: 'highway',
      categoryLabel: 'Highway City &bull; Family Amenities',
      image: '/assets/salford_kids_play_area.jpg',
      description:
        'Safe open-air playgrounds, curated green walking trails, and family relaxation arenas adjacent to dining boulevards.',
    },
  ];

  const filteredWorks =
    activeFilter === 'all'
      ? works
      : works.filter((work) => work.category === activeFilter);

  return (
    <section id="works" className="relative bg-black text-white pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-14 text-center">
        {/* Section Heading */}
        <h2 className="section-heading">
          <span>03.</span> Works
        </h2>
        <h3 className="section-subtitle">
          Highway Hubs &bull; Smart Modular Architecture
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

        <div className="the-line my-10" />
      </div>

      {/* Blackex Image Grid */}
      <div id="works-img-wrapper" className="w-full px-2">
        <div className="image-grid">
          {filteredWorks.map((work) => (
            <div
              key={work.id}
              onClick={() => setSelectedWork(work)}
              className="item-folio group cursor-pointer"
            >
              {/* Image */}
              <div
                className="works-img-all"
                style={{ backgroundImage: `url('${work.image}')` }}
              />

              {/* Hover Dark Overlay & Center Crosshair */}
              <div className="link-wrap">
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <div className="absolute w-8 h-[1px] bg-[#ff264a]" />
                  <div className="absolute h-8 w-[1px] bg-[#ff264a]" />
                </div>
              </div>

              {/* Hover Text Slide-Up */}
              <div className="description">
                <h3 className="font-montserrat text-sm md:text-base font-extrabold text-[#ff264a] uppercase tracking-tight">
                  {work.title}
                </h3>
                <div
                  className="description-second font-raleway text-[11px] text-white uppercase tracking-widest mt-1"
                  dangerouslySetInnerHTML={{ __html: work.categoryLabel }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Lightbox */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-black border border-white/20 p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedWork(null)}
              className="absolute top-4 right-4 text-white hover:text-[#ff264a] p-2 transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <div className="relative w-full h-[320px] md:h-[480px] mb-6 overflow-hidden bg-neutral-900 border border-white/10">
              <Image
                src={selectedWork.image}
                alt={selectedWork.title}
                fill
                className="object-contain"
              />
            </div>

            <div className="text-center">
              <span
                className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff264a] font-bold block mb-2"
                dangerouslySetInnerHTML={{ __html: selectedWork.categoryLabel }}
              />
              <h3 className="font-montserrat text-2xl font-black uppercase text-white tracking-tight mb-3">
                {selectedWork.title}
              </h3>
              <p className="font-raleway text-neutral-300 text-sm max-w-xl mx-auto leading-relaxed">
                {selectedWork.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
