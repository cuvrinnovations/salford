'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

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

const ML_WORKS: Record<string, { title: string; tag: string; subtitle: string; description: string; specs: string[] }> = {
  '01': {
    title: 'കാപ്സ്യൂൾ മോഡുലാർ പോഡ്',
    tag: 'മോഡുലാർ വീടുകൾ &bull; ഫാക്ടറി നിർമ്മിതം',
    subtitle: 'കൃത്യതയുള്ള ഗാൽവനൈസ്ഡ് സ്റ്റീൽ • 30–60 ദിവസം',
    description: 'റോബോട്ടിക് ഫാക്ടറിയിൽ കൃത്യതയോടെ മുൻകൂട്ടി നിർമ്മിക്കുന്ന സ്റ്റീൽ കാപ്സ്യൂൾ പോഡ്. സീറോ നിർമ്മാണ മാലിന്യത്തോടെ ആഡംബര പാർപ്പിട സൗകര്യം.',
    specs: ['ഗാൽവനൈസ്ഡ് ഹൈ-ടെൻസൈൽ സ്റ്റീൽ ഘടന', '30 മുതൽ 60 ദിവസത്തിനകം റെഡി-ടു-മൂവ്', '80% വനിതാ എഞ്ചിനീയറിംഗ് & വെൽഡിങ്', 'ട്രിപ്പിൾ-ഗ്ലേസ്ഡ് തെർമൽ സൗണ്ട്പ്രൂഫ് ഗ്ലാസ്'],
  },
  '02': {
    title: 'സെൻട്രൽ ഹൈവേ പ്ലാസ',
    tag: 'ഹൈവേ സിറ്റി &bull; 4-ഏക്കർ ക്യാമ്പസ്',
    subtitle: 'സ്റ്റാൻഡേർഡൈസ്ഡ് ട്രാൻസിറ്റ് ബൊളിവാർഡ് • NH-66',
    description: 'ദേശീയപാത 66-ൽ യാത്രാക്ലേശം പരിഹരിക്കാൻ 4 ഏക്കറിൽ ഒരുങ്ങുന്ന അത്യാധുനിക ക്യാമ്പസ്. പ്രകാശപൂരിതമായ പാതകളും 24 മണിക്കൂർ സുരക്ഷയും.',
    specs: ['4.0 ഏക്കർ വിസ്തൃതിയുള്ള സ്റ്റാൻഡേർഡൈസ്ഡ് പ്ലാസ', 'NH-66 ആക്സിലറേഷൻ ഡീസിലറേഷൻ പാതകൾ', '24 മണിക്കൂർ സിസിടിവി & കൺട്രോൾ റൂം', 'സുരക്ഷിതമായ പച്ചപ്പ് നിറഞ്ഞ നടപ്പാതകൾ'],
  },
  '03': {
    title: '350kW ഇവി സൂപ്പർഗ്രിഡ്',
    tag: 'ഹൈവേ സിറ്റി &bull; ഹരിത ഊർജ്ജം',
    subtitle: 'അൾട്രാ-ഫാസ്റ്റ് മൾട്ടി-ബേ ചാർജിങ് • ലിക്വിഡ് കൂൾഡ്',
    description: '18 മിനിറ്റിനുള്ളിൽ 10% മുതൽ 80% വരെ അതിവേഗത്തിൽ ചാർജ് ചെയ്യാൻ കഴിയുന്ന അത്യാധുനിക ഡിസി ഫാസ്റ്റ് ചാർജിങ് ഹബ്ബുകൾ. NexMile വഴി ബുക്ക് ചെയ്യാം.',
    specs: ['350kW ലിക്വിഡ് കൂൾഡ് CCS2 ഡിസ്പെൻസറുകൾ', 'ഡൈനാമിക് മൾട്ടി-വെഹിക്കിൾ പവർ ബാലൻസിങ്', 'NexMile ആപ്പ് വഴിയുള്ള സ്ലോട്ട് ബുക്കിംഗ്', 'വാണിജ്യ വാഹനങ്ങൾക്കായി പ്രത്യേക ചാർജിങ് ബേകൾ'],
  },
  '04': {
    title: 'എക്സിക്യൂട്ടീവ് സ്യൂട്ടുകളും കോ-വർക്കിംഗും',
    tag: 'ഹൈവേ സിറ്റി &bull; ബിസിനസ് ഹബ്',
    subtitle: 'ശബ്ദരഹിത ഐസൊലേഷൻ • ഗിഗാബിറ്റ് ഫൈബർ',
    description: 'യാത്രയ്ക്കിടയിലും ഔദ്യോഗിക ജോലികൾ തടസ്സമില്ലാതെ നിർവ്വഹിക്കാൻ സൗണ്ട്പ്രൂഫ് വർക്ക്സ്റ്റേഷനുകളും ഹൈ-സ്പീഡ് കോൺഫറൻസ് സൗകര്യങ്ങളും.',
    specs: ['1Gbps ഡെഡിക്കേറ്റഡ് ഒപ്റ്റിക്കൽ ഫൈബർ', 'പ്രൈവറ്റ് വീഡിയോ കോൺഫറൻസ് സ്റ്റുഡിയോകൾ', 'സ്മാർട്ട് കീകാർഡ് പ്രവേശനം', 'നിശബ്ദ ശബ്ദനിയന്ത്രണ സാങ്കേതികവിദ്യ (STC 50+)'],
  },
  '05': {
    title: 'റെസ്റ്റ് സ്യൂട്ടുകളും സ്ലീപ്പ് പോഡുകളും',
    tag: 'ഹൈവേ സിറ്റി &bull; വിശ്രമ സ്യൂട്ടുകൾ',
    subtitle: 'ഡ്രൈവർമാരുടെ യാത്രാക്ഷീണം അകറ്റാൻ • സീറോ ഫാറ്റീഗ്',
    description: 'യാത്രാക്ഷീണം ഒഴിവാക്കാനും സുരക്ഷിത യാത്ര ഉറപ്പാക്കാനും എയർ കണ്ടീഷൻ ചെയ്ത അത്യാധുനിക പ്രൈവറ്റ് സ്ലീപ്പ് പോഡുകളും കുടുംബ സ്യൂട്ടുകളും.',
    specs: ['വ്യക്തിഗത താപനില & ആംബിയന്റ് ലൈറ്റിംഗ്', 'ഹോസ്പിറ്റൽ-ഗ്രേഡ് HEPA എയർ ഫിൽട്ടറേഷൻ', '2 മണിക്കൂർ മുതൽ രാത്രി മുഴുവൻ ബുക്കിംഗ് സൗകര്യം', 'സുരക്ഷിത ലഗേജ് ലോക്കറുകളും ശുചിത്വ സൗകര്യങ്ങളും'],
  },
  '06': {
    title: 'ഏവിയേഷൻ വെർട്ടിപോർട്ട്',
    tag: 'ഹൈവേ സിറ്റി &bull; ഡ്രോൺ & ഏവിയേഷൻ',
    subtitle: 'eVTOL & എയർ ആംബുലൻസ് ലാൻഡിങ് പാഡ് • റൂഫ്‌ടോപ്പ്',
    description: 'അടിയന്തര മെഡിക്കൽ സർവീസുകൾക്കും എയർ ആംബുലൻസുകൾക്കും മെഡിക്കൽ ഡ്രോണുകൾക്കുമായി സജ്ജീകരിച്ചിട്ടുള്ള റൂഫ്‌ടോപ്പ് ലാൻഡിങ് പാഡ്.',
    specs: ['ഡിജിസിഎ മാനദണ്ഡപ്രകാരമുള്ള റൂഫ്‌ടോപ്പ് പാഡ്', 'അടിയന്തര എയർ-ആംബുലൻസ് രക്ഷാപ്രവർത്തനം', 'മെഡിക്കൽ ലോജിസ്റ്റിക്സ് ഹെവി-ലിഫ്റ്റ് ഡ്രോൺ പോർട്ട്', 'ഓട്ടോമേറ്റഡ് കാലാവസ്ഥാ നിരീക്ഷണ സംവിധാനം'],
  },
  '07': {
    title: 'സാനിറ്റേഷൻ ആർക്കിടെക്ചർ',
    tag: 'ഹൈവേ സിറ്റി &bull; സാനിറ്റേഷൻ മാനദണ്ഡം',
    subtitle: 'ടച്ച്‌ലെസ്സ് ഹൈജീൻ • ലക്ഷ്വറി ഡ്രസ്സിങ് സ്യൂട്ടുകൾ',
    description: 'അന്താരാഷ്ട്ര വിമാനത്താവള നിലവാരത്തെ വെല്ലുന്ന ഹോസ്പിറ്റൽ-ഗ്രേഡ് കോൺടാക്റ്റ്‌ലെസ്സ് സാനിറ്റേഷൻ സ്യൂട്ടുകളും ബേബി-കെയർ സ്റ്റേഷനുകളും.',
    specs: ['100% ടച്ച്‌ലെസ്സ് സെൻസർ ഫ്യൂസറ്റുകൾ', 'പ്രൈവറ്റ് ഹോട്ട് ഷവർ & ഡ്രസ്സിങ് ക്യാബിനുകൾ', 'സാനിറ്ററി നാപ്കിൻ വെൻഡിംഗ് & ഡിസ്പോസൽ', 'ഭിന്നശേഷി സൗഹൃദ വീൽചെയർ പ്രവേശനം'],
  },
  '08': {
    title: 'കുട്ടികൾക്കായുള്ള പാർക്കും ഭക്ഷണശാലകളും',
    tag: 'ഹൈവേ സിറ്റി &bull; വിനോദവും ഭക്ഷണവും',
    subtitle: 'ഹരിത പ്രകൃതി • സുരക്ഷിത കളിയിടം',
    description: 'കുട്ടികൾക്കായുള്ള സുരക്ഷിത കളിസ്ഥലങ്ങൾ, പച്ചപ്പുനിറഞ്ഞ നടപ്പാതകൾ, മലബാർ പാരമ്പര്യ ഭക്ഷണ ശാലകൾ എന്നിവയുടെ സംയോജനം.',
    specs: ['സുരക്ഷിതമായ റബ്ബറൈസ്ഡ് ഫ്ലോറിംഗ്', 'തണൽ വിരിച്ച സുരക്ഷിത കളിയിടം', 'തുറസ്സായ ആഹാരശാലാ ശൃംഖല', 'കേരള തനിമയാർന്ന പ്രകൃതിദത്ത ലാൻഡ്‌സ്‌കേപ്പ്'],
  },
};

export default function WorksSection() {
  const [works, setWorks] = useState<WorkItem[]>(INITIAL_WORKS);
  const [activeFilter, setActiveFilter] = useState<'all' | 'highway' | 'modular'>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const { language, t } = useLanguage();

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
          <span>{t('works.headingNumber', '04.')}</span> {t('works.headingTitle', 'Works')}
        </h2>
        <h3 className="section-subtitle">
          {language === 'ml' ? 'ഹൈവേ സിറ്റികൾ • സ്മാർട്ട് മോഡുലാർ വീടുകൾ' : 'Highway Cities • Smart Modular Homes'}
        </h3>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center space-x-6 mt-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`font-montserrat text-xs uppercase tracking-[0.2em] font-bold transition-all pb-1 border-b ${
              activeFilter === 'all'
                ? 'text-[#ff5f1f] border-[#ff5f1f]'
                : 'text-neutral-500 border-transparent hover:text-white'
            }`}
          >
            {t('works.filterAll', 'All Works')}
          </button>
          <button
            onClick={() => setActiveFilter('highway')}
            className={`font-montserrat text-xs uppercase tracking-[0.2em] font-bold transition-all pb-1 border-b ${
              activeFilter === 'highway'
                ? 'text-[#ff5f1f] border-[#ff5f1f]'
                : 'text-neutral-500 border-transparent hover:text-white'
            }`}
          >
            {t('works.filterHighway', 'Highway City')}
          </button>
          <button
            onClick={() => setActiveFilter('modular')}
            className={`font-montserrat text-xs uppercase tracking-[0.2em] font-bold transition-all pb-1 border-b ${
              activeFilter === 'modular'
                ? 'text-[#ff5f1f] border-[#ff5f1f]'
                : 'text-neutral-500 border-transparent hover:text-white'
            }`}
          >
            {t('works.filterModular', 'Smart Modular')}
          </button>
        </div>

        <div className="the-line my-12" />
      </div>

      {/* Works Cards Grid in Editorial Magazine Style */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work) => {
            const mlItem = ML_WORKS[work.id];
            const displayTitle = language === 'ml' && mlItem ? mlItem.title : work.title;
            const displayTag = language === 'ml' && mlItem ? mlItem.tag : work.tag;
            const displaySubtitle = language === 'ml' && mlItem ? mlItem.subtitle : work.subtitle;
            const displayDescription = language === 'ml' && mlItem ? mlItem.description : work.description;

            return (
              <div
                key={work.id}
                className="group border border-white/10 bg-[#121212] flex flex-col hover:border-[#ff5f1f]/60 transition-all duration-500 overflow-hidden"
              >
                {/* Image Container with Smooth Zoom on Hover */}
                <div className="relative w-full h-56 md:h-64 overflow-hidden bg-neutral-900">
                  <Image
                    src={work.image}
                    alt={displayTitle}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                </div>

                {/* Figcaption / Content Block */}
                <div className="p-8 flex flex-col flex-grow text-center bg-[#121212]">
                  {/* Category / Date Tag */}
                  <div
                    className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff5f1f] font-bold mb-3"
                    dangerouslySetInnerHTML={{ __html: displayTag }}
                  />

                  {/* Card Title in Salford Crimson */}
                  <h4 className="font-montserrat text-xl font-extrabold text-[#ff5f1f] uppercase tracking-tight mb-2">
                    {displayTitle}
                  </h4>

                  {/* Subtitle in Clean White */}
                  <h3 className="font-montserrat text-xs uppercase tracking-wider text-white mb-4">
                    {displaySubtitle}
                  </h3>

                  {/* Hairline Divider */}
                  <div className="w-12 h-[1px] bg-white/20 mx-auto mb-4" />

                  {/* Description Paragraph */}
                  <p className="font-raleway text-neutral-400 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                    {displayDescription}
                  </p>

                  {/* Signature Architectural Corner-Brackets Button */}
                  <div className="the-button-wrapper mt-auto pt-2">
                    <button
                      onClick={() => setSelectedWork(work)}
                      className="the-button"
                    >
                      <span>{language === 'ml' ? 'സവിശേഷതകൾ' : 'View Specs'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Full Technical Specifications */}
      {selectedWork && (() => {
        const mlItem = ML_WORKS[selectedWork.id];
        const displayTitle = language === 'ml' && mlItem ? mlItem.title : selectedWork.title;
        const displayTag = language === 'ml' && mlItem ? mlItem.tag : selectedWork.tag;
        const displaySubtitle = language === 'ml' && mlItem ? mlItem.subtitle : selectedWork.subtitle;
        const displayDescription = language === 'ml' && mlItem ? mlItem.description : selectedWork.description;
        const displaySpecs = language === 'ml' && mlItem ? mlItem.specs : selectedWork.specs;

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
            onClick={() => setSelectedWork(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#121212] border border-[#ff5f1f]/50 p-6 md:p-10 max-h-[90vh] overflow-y-auto custom-drawer-scroll"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute top-4 right-4 text-white hover:text-[#ff5f1f] p-2 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={26} />
              </button>

              {/* High-Res Visual */}
              <div className="relative w-full h-[280px] md:h-[420px] mb-6 overflow-hidden bg-black border border-white/10">
                <Image
                  src={selectedWork.image}
                  alt={displayTitle}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Header Details */}
              <div className="text-center mb-6">
                <span
                  className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold block mb-2"
                  dangerouslySetInnerHTML={{ __html: displayTag }}
                />
                <h3 className="font-montserrat text-2xl md:text-3xl font-black uppercase text-white tracking-tight mb-2">
                  {displayTitle}
                </h3>
                <p className="font-raleway text-xs uppercase tracking-widest text-neutral-400 mb-4">
                  {displaySubtitle}
                </p>
                <p className="font-raleway text-neutral-300 text-sm max-w-2xl mx-auto leading-relaxed">
                  {displayDescription}
                </p>
              </div>

              {/* Technical Specifications Bento */}
              <div className="border-t border-white/10 pt-6 mt-6">
                <h4 className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold mb-4 text-center">
                  {language === 'ml' ? 'സാങ്കേതിക സവിശേഷതകളും മാനദണ്ഡങ്ങളും' : 'Technical Highlights & Compliance'}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                  {displaySpecs.map((spec, i) => (
                    <div
                      key={i}
                      className="flex items-center space-x-3 p-3 bg-neutral-900/60 border border-white/5 text-xs text-neutral-200 font-raleway"
                    >
                      <CheckCircle2 size={16} className="text-[#ff5f1f] flex-shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <div className="the-button-wrapper mt-8 text-center">
                <button
                  onClick={() => setSelectedWork(null)}
                  className="the-button cursor-pointer"
                >
                  <span>{language === 'ml' ? 'വിൻഡോ ക്ലോസ് ചെയ്യുക' : 'Close Window'}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
