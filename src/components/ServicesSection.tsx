'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { CMSDivision } from '@/lib/cms-store';
import { useLanguage } from '@/context/LanguageContext';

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

const ML_DIVISIONS: Record<string, { title: string; subtitle: string; description: string; linkText: string }> = {
  '01': {
    title: 'എൻ.എച്ച്-66 ഹൈവേ സിറ്റി സൂപ്പർഗ്രിഡ്',
    subtitle: 'പ്രൊജക്റ്റ് 01 &bull; 4-ഏക്കർ കോറിഡോർ ഹബ്ബുകൾ',
    description:
      'കേരളത്തിലെ ദേശീയപാത 66-ൽ 4 ഏക്കർ വിസ്തൃതിയിൽ ഒരുങ്ങുന്ന സ്മാർട്ട് വേസൈഡ് സിറ്റികൾ. 350kW ഡിസി അൾട്രാ-ഫാസ്റ്റ് ഇവി സൂപ്പർഗ്രിഡ്, എക്സിക്യൂട്ടീവ് സ്യൂട്ടുകൾ, സ്ലീപ്പ് പോഡുകൾ, കുടുംബ യാത്രാ ഡൈനറുകൾ, എമർജൻസി എയർ വെർട്ടിപോർട്ടുകൾ എന്നിവ നൽകുന്നു.',
    linkText: 'വിവരങ്ങൾ അറിയുക →',
  },
  '02': {
    title: 'ഫാക്ടറി സ്മാർട്ട് മോഡുലാർ വീടുകൾ',
    subtitle: 'പ്രൊജക്റ്റ് 02 &bull; റോബോട്ടിക് ഫാക്ടറി നിർമ്മിത സ്റ്റീൽ വീടുകൾ',
    description:
      'റോബോട്ടിക് നിർമ്മാണശാലകളിൽ കൃത്യതയോടെ നിർമ്മിക്കുന്ന സ്റ്റീൽ കാപ്സ്യൂൾ വീടുകൾ. 30 മുതൽ 60 ദിവസത്തിനകം നിർമ്മാണം, സീറോ ഓൺ-സൈറ്റ് വേസ്റ്റ്, പൂർണ്ണ ഇൻസുലേഷൻ, ഭൂകമ്പ പ്രതിരോധം എന്നിവ 80% വനിതാ എഞ്ചിനീയറിംഗ് ടീമിന്റെ നേതൃത്വത്തിൽ ഒരുക്കുന്നു.',
    linkText: 'മോഡുലാർ വീടുകൾ കാണുക →',
  },
  '03': {
    title: 'NexMile ഡിജിറ്റൽ ട്രാൻസിറ്റ് പ്ലാറ്റ്‌ഫോം',
    subtitle: 'ഡിജിറ്റൽ മൊബിലിറ്റി സൂപ്പർ-ആപ്പ്',
    description:
      'തത്സമയ ഇവി ചാർജിങ് ക്യൂയിംഗ്, സ്ലീപ്പ് പോഡ് ആക്‌സസ്, മീറ്റിംഗ് റൂം ബുക്കിംഗ്, ഫുഡ് ഓർഡറിംഗ്, കോ-ഓപ്പറേറ്റീവ് അംഗത്വ ഓഹരി സ്ഥിരീകരണം എന്നിവ നൽകുന്ന സംയോജിത മൊബിലിറ്റി ആപ്ലിക്കേഷൻ.',
    linkText: 'NexMile-നെക്കുറിച്ച് അറിയുക →',
  },
};

export default function ServicesSection() {
  const [divisions, setDivisions] = useState<CMSDivision[]>(INITIAL_DIVISIONS);
  const { language, t } = useLanguage();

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
            <span>{t('services.headingNumber', '03.')}</span> {t('services.headingTitle', 'Divisions')}
          </h2>
          <h3 className="section-subtitle">
            {t('services.subtitle', 'Infrastructure • Modular Living • Digital Mobility')}
          </h3>
          <p className="font-raleway text-neutral-400 text-sm md:text-base max-w-2xl mx-auto mt-6 text-center leading-relaxed">
            {language === 'ml'
              ? 'വൻകിട സിവിൽ എഞ്ചിനീയറിംഗ്, ഓട്ടോമേറ്റഡ് മോഡുലാർ ഫാബ്രിക്കേഷൻ, ഡിജിറ്റൽ ഇൻഫ്രാസ്ട്രക്ചർ എന്നിവയെ സംയോജിപ്പിച്ച് സാൽഫോർഡ് മുന്നേറുന്നു.'
              : 'SALFORD harmonizes large-scale civil engineering, automated modular prefabrication, and digital infrastructure under sovereign cooperative governance.'}
          </p>
        </div>

        <div className="the-line my-12" />
      </div>

      {/* Alternating Service Blocks */}
      <div className="w-full">
        {divisions.map((item, index) => {
          const isReverse = index % 2 !== 0;
          const mlData = ML_DIVISIONS[item.id];
          const displayTitle = language === 'ml' && mlData ? mlData.title : item.title;
          const displaySubtitle = language === 'ml' && mlData ? mlData.subtitle : item.subtitle;
          const displayDescription = language === 'ml' && mlData ? mlData.description : item.description;
          const displayLinkText = language === 'ml' && mlData ? mlData.linkText : item.linkText;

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
                  alt={displayTitle}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 hover:bg-black/10 transition-colors" />
              </div>

              {/* Content Column */}
              <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-20 bg-black">
                <div className="max-w-md text-center md:text-left">
                  <span
                    className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold block mb-2"
                    dangerouslySetInnerHTML={{ __html: displaySubtitle }}
                  />
                  <h4 className="font-montserrat text-2xl lg:text-3xl font-extrabold text-white uppercase tracking-tight mb-6">
                    {displayTitle}
                  </h4>
                  <p className="font-raleway text-neutral-300 text-sm leading-relaxed mb-8">
                    {displayDescription}
                  </p>

                  <div className="the-button-wrapper inline-block">
                    <a href={item.linkHref} className="the-button">
                      <span>{displayLinkText}</span>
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
