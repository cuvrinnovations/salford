'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { CMSImpact } from '@/lib/cms-store';
import { useLanguage } from '@/context/LanguageContext';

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

const ML_IMPACTS: Record<string, { badge: string; title: string; description: string }> = {
  '01': {
    badge: 'തൊഴിൽ ശാക്തീകരണം',
    title: '80% വനിതാ എഞ്ചിനീയറിംഗ് വർക്ക്ഫോഴ്സ്',
    description:
      'ഹെവി സിവിൽ മാനുഫാക്ചറിംഗ് രംഗത്ത് പുതിയ ചരിത്രം കുറിച്ച് റോബോട്ടിക് വെൽഡിങ്ങിലും മോഡുലാർ അസംബ്ലിയിലും 80% വനിതാ പ്രാതിനിധ്യം ഉറപ്പാക്കുന്നു.',
  },
  '02': {
    badge: 'വിഷൻ 2035',
    title: '5,000 സർട്ടിഫൈഡ് ഹരിത തൊഴിലുകൾ',
    description:
      'ഹൈവേ സിറ്റികളിലൂടെയും അത്യാധുനിക ഫാക്ടറികളിലൂടെയും കേരളത്തിലുടനീളം സുസ്ഥിരമായ ഉയർന്ന സാങ്കേതിക തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കുന്നു.',
  },
  '03': {
    badge: 'ഹരിത നിർമ്മാണം',
    title: 'സീറോ ഓൺ-സൈറ്റ് നിർമ്മാണ മാലിന്യം',
    description:
      'ഫാക്ടറിയിൽ കൃത്യതയോടെ മുൻകൂട്ടി നിർമ്മിക്കുന്നതിനാൽ പരമ്പരാഗത നിർമ്മാണത്തിലെ 95% വസ്തു മാലിന്യങ്ങളും ഒഴിവാക്കപ്പെടുന്നു.',
  },
};

export default function ImpactSection() {
  const [impacts, setImpacts] = useState<CMSImpact[]>(INITIAL_IMPACTS);
  const { language, t } = useLanguage();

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
            <span>{t('impact.headingNumber', '05.')}</span> {t('impact.headingTitle', 'Impact')}
          </h2>
          <h3 className="section-subtitle">
            {language === 'ml'
              ? 'വനിതാ പ്രാതിനിധ്യം • ഹരിത വ്യാവസായിക വികസനം'
              : 'Women-Led Precision • Green Industrialization'}
          </h3>
          <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
            {language === 'ml'
              ? 'സഹകരണ തത്വങ്ങളെ സാമൂഹിക പരിവർത്തനമാക്കി മാറ്റി വൻകിട നിർമ്മാണ മേഖലയിലും ദേശീയപാത അടിസ്ഥാന സൗകര്യങ്ങളിലും പുതിയ മാതൃക സൃഷ്ടിക്കുകയാണ് സാൽഫോർഡ്.'
              : 'SALFORD translates cooperative principles into tangible social transformation—democratizing advanced manufacturing and highway infrastructure.'}
          </p>
        </div>

        <div className="the-line my-12" />

        {/* 3 Editorial News / Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {impacts.map((item) => {
            const mlItem = ML_IMPACTS[item.id];
            const displayBadge = language === 'ml' && mlItem ? mlItem.badge : item.badge;
            const displayTitle = language === 'ml' && mlItem ? mlItem.title : item.title;
            const displayDescription = language === 'ml' && mlItem ? mlItem.description : item.description;

            return (
              <div
                key={item.id}
                className="group border border-white/10 bg-neutral-950 flex flex-col hover:border-[#ff264a]/50 transition-all duration-400"
              >
                <div className="relative w-full h-52 overflow-hidden bg-neutral-900">
                  <Image
                    src={item.image}
                    alt={displayTitle}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] font-bold mb-3">
                    {displayBadge}
                  </div>
                  <h4 className="font-montserrat text-lg font-black text-white uppercase tracking-tight mb-4">
                    {displayTitle}
                  </h4>
                  <p className="font-raleway text-neutral-400 text-xs md:text-sm leading-relaxed mb-6 flex-grow">
                    {displayDescription}
                  </p>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href="#contact"
                      className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-[#ff264a] hover:text-white transition-colors inline-block"
                    >
                      {language === 'ml' ? 'സാൽഫോർഡുമായി പങ്കാളിയാകൂ →' : 'Partner With Salford →'}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
