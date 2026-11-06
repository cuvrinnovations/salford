'use client';

import { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import type { CMSAboutData } from '@/lib/cms-store';
import { useLanguage } from '@/context/LanguageContext';

const INITIAL_ABOUT: CMSAboutData = {
  headingNumber: '01.',
  subtitle: 'National Cooperative Enterprise • Reg: MSCS/CR/1691/2026',
  quote: "Salford Multi-State Housing and Construction Cooperative Society Limited engineers India's next-generation infrastructure—pioneering ultra-fast highway supergrids and precision factory-built modular architecture.",
  quoteAuthor: '— Salford Central Command • Ministry of Cooperation, Govt. of India',
  project1Title: 'Project 01 • Highway City',
  project1Desc: "Standardized 4-acre highway wayside cities engineered along Kerala's National Highway 66 corridor. Providing heavy 350kW DC EV supercharging, executive business boardrooms, rest suites, snooze pods, and rooftop vertiports.",
  project1LinkText: 'Explore Highway Plazas →',
  project1LinkHref: '#services',
  project2Title: 'Project 02 • Modular Homes',
  project2Desc: 'Next-generation precision steel capsule homes fabricated in climate-controlled robotic factories. Move-in ready in 30 to 60 days with zero on-site waste, engineered by a pioneering 80% women technical workforce.',
  project2LinkText: 'Explore Modular Architecture →',
  project2LinkHref: '#services',
};

export default function AboutSection() {
  const [about, setAbout] = useState<CMSAboutData>(INITIAL_ABOUT);
  const { t, language } = useLanguage();

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data.about) {
          setAbout(data.about);
        }
      })
      .catch((err) => console.debug('About CMS fetch fallback:', err));
  }, []);

  const isMalayalam = language === 'ml';

  const headingNumber = about.headingNumber || '01.';
  const headingTitle = isMalayalam ? t('about.headingTitle', 'ആമുഖം') : 'About';
  const subtitle = isMalayalam ? t('about.subtitle') : about.subtitle;
  const quote = isMalayalam ? t('about.quote') : about.quote;
  const quoteAuthor = isMalayalam ? t('about.quoteAuthor') : about.quoteAuthor;
  const p1Title = isMalayalam ? t('about.p1Title') : about.project1Title;
  const p1Desc = isMalayalam ? t('about.p1Desc') : about.project1Desc;
  const p1Link = isMalayalam ? t('about.p1Link') : about.project1LinkText;
  const p2Title = isMalayalam ? t('about.p2Title') : about.project2Title;
  const p2Desc = isMalayalam ? t('about.p2Desc') : about.project2Desc;
  const p2Link = isMalayalam ? t('about.p2Link') : about.project2LinkText;

  return (
    <section id="about" className="relative bg-black text-white pt-28 pb-20 px-6 md:px-12 z-20">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            <span>{headingNumber}</span> {headingTitle}
          </h2>
          <h3 className="section-subtitle">
            {subtitle}
          </h3>
        </div>

        {/* Large Testimonial / Manifesto Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex justify-center mb-6">
            <Quote size={40} className="text-[#ff5f1f]" />
          </div>

          <p className="font-montserrat text-lg md:text-2xl font-light leading-relaxed text-neutral-200 tracking-wide mb-8">
            {quote}
          </p>

          <div className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold">
            {quoteAuthor}
          </div>
        </div>

        {/* Central Vertical Line */}
        <div className="the-line my-12" />

        {/* Two Flagship Undertakings Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-4xl mx-auto text-neutral-300 font-raleway text-sm md:text-base leading-relaxed">
          <div>
            <h4 className="font-montserrat text-lg font-bold text-white tracking-wider uppercase mb-3 border-b border-white/20 pb-2">
              {p1Title}
            </h4>
            <p className="mb-4">
              {p1Desc}
            </p>
            <a
              href={about.project1LinkHref || '#services'}
              className="font-montserrat text-xs uppercase tracking-widest text-[#ff5f1f] border-b border-[#ff5f1f] hover:text-white hover:border-white transition-colors inline-block"
            >
              {p1Link}
            </a>
          </div>

          <div>
            <h4 className="font-montserrat text-lg font-bold text-white tracking-wider uppercase mb-3 border-b border-white/20 pb-2">
              {p2Title}
            </h4>
            <p className="mb-4">
              {p2Desc}
            </p>
            <a
              href={about.project2LinkHref || '#services'}
              className="font-montserrat text-xs uppercase tracking-widest text-[#ff5f1f] border-b border-[#ff5f1f] hover:text-white hover:border-white transition-colors inline-block"
            >
              {p2Link}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
