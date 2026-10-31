'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

const INITIAL_FACTS = [
  {
    number: '350 kW',
    title: 'EV Supergrids',
    mlTitle: 'ഇവി സൂപ്പർഗ്രിഡ്',
    isPrimary: true,
  },
  {
    number: '4.0 Acres',
    title: 'Highway Plazas',
    mlTitle: 'ഹൈവേ പ്ലാസകൾ',
    isPrimary: true,
  },
  {
    number: '30–60 Days',
    title: 'Factory Delivery',
    mlTitle: 'ഫാക്ടറി ഡെലിവറി',
    isPrimary: false,
  },
  {
    number: '80%',
    title: 'Women Workforce',
    mlTitle: 'വനിതാ തൊഴിൽശക്തി',
    isPrimary: false,
  },
];

export default function FactsSection() {
  const [facts, setFacts] = useState(INITIAL_FACTS);
  const { language } = useLanguage();
  const isMalayalam = language === 'ml';

  useEffect(() => {
    fetch('/api/content')
      .then((res) => res.json())
      .then((data) => {
        if (data.facts && Array.isArray(data.facts) && data.facts.length > 0) {
          setFacts(data.facts.map((f: { number: string; title: string; isPrimary: boolean }, idx: number) => ({
            number: f.number,
            title: f.title,
            mlTitle: INITIAL_FACTS[idx]?.mlTitle || f.title,
            isPrimary: f.isPrimary,
          })));
        }
      })
      .catch((err) => console.debug('Facts CMS fetch fallback:', err));
  }, []);

  return (
    <>
      {/* Upper Large Section Divider */}
      <div className="inner-divider-large" />

      {/* Facts Parallax Section */}
      <section className="section-parallax relative w-full overflow-hidden" id="facts">
        <div className="container-fluid sections relative z-10 w-full px-4 md:px-8">
          <div className="row">
            {/* Parallax background wrapper */}
            <div
              className="parallax parallax-facts relative w-full bg-cover bg-center bg-fixed"
              style={{
                backgroundImage: "url('/assets/nh66_aerial.jpg')",
              }}
            >
              {/* Parallax Dark Overlay 85% */}
              <div className="parallax-overlay" />

              {/* Parallax Content */}
              <div className="parallax-content relative z-10 max-w-6xl mx-auto px-4">
                <div className="facts-counter-wrapper grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
                  {facts.map((fact, index) => (
                    <div key={index} className="text-center">
                      {/* Counter Number */}
                      <div className="facts-counter-number">
                        {fact.number}
                      </div>

                      {/* Description with inner-dividers and the vertical line */}
                      <div
                        className={`facts-counter-description ${
                          fact.isPrimary ? 'facts-counter-description-primary' : ''
                        }`}
                      >
                        <div className="inner-divider" />
                        <div className="the-line the-line-facts" />
                        <div className="inner-divider" />
                        <span className="facts-counter-title">
                          {isMalayalam ? fact.mlTitle : fact.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lower Large Section Divider */}
      <div className="inner-divider-large" />
    </>
  );
}
