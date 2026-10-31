'use client';

import { useState, useEffect } from 'react';
import WaveAnimation from './WaveAnimation';
import { useLanguage } from '@/context/LanguageContext';

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t, language } = useLanguage();

  const heroImages = [
    {
      src: '/assets/salford_cooperative_hero_bw.jpg',
      alt: 'Salford Flagship Modular Pod and Highway Infrastructure',
    },
    {
      src: '/assets/salford_hero_bw_modular.jpg',
      alt: 'Salford Smart Modular Capsule Home Pod',
    },
    {
      src: '/assets/salford_hero_bw_highway.jpg',
      alt: 'Salford Highway City 4-Acre Plaza Campus',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <div
      className="upper-page relative w-full h-screen min-h-[680px] overflow-hidden flex items-center justify-center bg-black"
      id="home"
    >
      {/* Auto-Crossfading High-Contrast Black & White Hero Backgrounds */}
      {heroImages.map((image, index) => (
        <div
          key={image.src}
          className={`hero-bg absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
            index === currentIndex
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{
            backgroundImage: `url('${image.src}')`,
            filter: 'contrast(1.15) brightness(0.8)',
          }}
          aria-hidden={index !== currentIndex}
        />
      ))}

      {/* Editorial Vignette Overlay Linear Gradient */}
      <div className="overlay-top-bottom-dark-85 absolute inset-0 z-0 pointer-events-none" />

      {/* Center Introduction Content */}
      <div className="relative z-20 introduction text-center max-w-4xl px-6">
        <div className="mb-4 inline-block">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#ff264a] border border-[#ff264a]/50 px-3 py-1 bg-black/60">
            {t('hero.badge', 'MSCS / CR / 1691 / 2026 • GOVT OF INDIA')}
          </span>
        </div>

        <h1 className="home-page-title font-montserrat text-5xl md:text-7xl lg:text-8xl font-black uppercase text-white tracking-tight mb-4">
          {language === 'ml' ? (
            <>സാൽഫോർഡ് <span>സൊസൈറ്റി</span></>
          ) : (
            <>SALFORD <span>SOCIETY</span></>
          )}
        </h1>

        <div className="relative w-full max-w-2xl mx-auto overflow-hidden py-2">
          <h2 className="home-page-subtitle font-raleway font-semibold text-[11px] md:text-[13px] tracking-[0.25em] uppercase text-white px-8">
            {t('hero.subtitle', 'HIGHWAY CITY • SMART MODULAR HOMES')}
          </h2>
        </div>
      </div>

      {/* Signature Fluid Wave Canvas at Bottom */}
      <WaveAnimation />

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-indicator-wrapper">
          <div className="scroll-line" />
        </div>
      </div>
    </div>
  );
}
