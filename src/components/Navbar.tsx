'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check current section for active link
      const sections = ['home', 'about', 'vision', 'services', 'works', 'impact', 'team', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinksLeft = [
    { name: t('nav.home', 'Home'), href: '#home', id: 'home' },
    { name: t('nav.about', 'About'), href: '#about', id: 'about' },
    { name: t('nav.vision', 'Vision'), href: '#vision', id: 'vision' },
    { name: t('nav.divisions', 'Divisions'), href: '#services', id: 'services' },
    { name: t('nav.works', 'Works'), href: '#works', id: 'works' },
  ];

  const navLinksRight = [
    { name: t('nav.impact', 'Impact'), href: '#impact', id: 'impact' },
    { name: t('nav.team', 'Team'), href: '#team', id: 'team' },
    { name: t('nav.contact', 'Contact'), href: '#contact', id: 'contact' },
  ];

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-white/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
        {/* Mobile / Tablet Brand */}
        <Link
          href="#home"
          className="lg:hidden flex items-center space-x-2.5 transition-opacity hover:opacity-85"
        >
          <div className="relative w-8 h-8 flex-shrink-0">
            <Image
              src="/assets/salford_logo_emblem.png"
              alt="Salford Logo"
              fill
              className="object-contain drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]"
              priority
            />
          </div>
          <span className="font-montserrat text-lg font-black tracking-widest text-white uppercase leading-none select-none">
            SALFORD
          </span>
        </Link>

        {/* Mobile / Tablet Right Controls */}
        <div className="lg:hidden flex items-center space-x-2">
          <LanguageToggle showIcon={false} />
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 focus:outline-none hover:text-[#ff264a] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Desktop Navigation Layout (Mathematically Centered Brand & Perfectly Balanced Wings) */}
        <div className="hidden lg:flex items-center w-full relative">
          {/* Left Navigation Wing (5 items) */}
          <div className="w-1/2 flex items-center justify-end pr-14 xl:pr-18">
            <div className="flex items-center space-x-4 lg:space-x-5 xl:space-x-6">
              {navLinksLeft.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`link-underline-menu text-xs tracking-wider ${
                    activeSection === link.id ? 'active' : ''
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Center Brand: Mathematically Centered at Exact 50.00% */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center pointer-events-auto">
            <Link
              href="#home"
              className="flex items-center space-x-2.5 xl:space-x-3 transition-opacity hover:opacity-85 group"
            >
              <div className="relative w-8 h-8 xl:w-9 xl:h-9 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/assets/salford_logo_emblem.png"
                  alt="Salford Logo"
                  fill
                  className="object-contain drop-shadow-[0_0_12px_rgba(255,215,0,0.3)]"
                  priority
                />
              </div>
              <span className="font-montserrat text-lg xl:text-xl font-black tracking-[0.2em] text-white uppercase leading-none select-none">
                SALFORD
              </span>
            </Link>
          </div>

          {/* Right Navigation Wing (3 items + Divider + Controls) */}
          <div className="w-1/2 flex items-center justify-start pl-14 xl:pl-18">
            <div className="flex items-center space-x-4 lg:space-x-5 xl:space-x-6">
              {navLinksRight.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`link-underline-menu text-xs tracking-wider ${
                    activeSection === link.id ? 'active' : ''
                  }`}
                >
                  {link.name}
                </a>
              ))}

              {/* Hairline Divider between Nav Links & Language/Theme Controls */}
              <div className="h-4 w-[1px] bg-white/20" />

              {/* Integrated Controls (Flex item - NEVER overlaps) */}
              <div className="flex items-center space-x-2">
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black/98 border-b border-white/10 px-8 py-8 transition-all">
          <ul className="flex flex-col space-y-5 text-center">
            {[...navLinksLeft, ...navLinksRight].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-montserrat text-sm font-bold tracking-widest uppercase block py-2 transition-colors ${
                    activeSection === link.id
                      ? 'text-[#ff264a]'
                      : 'text-white hover:text-[#ff264a]'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="pt-4 flex items-center justify-center space-x-3 border-t border-white/10">
              <LanguageToggle />
              <ThemeToggle />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
