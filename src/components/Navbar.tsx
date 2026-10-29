'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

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
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Vision', href: '#vision', id: 'vision' },
    { name: 'Divisions', href: '#services', id: 'services' },
  ];

  const navLinksRight = [
    { name: 'Works', href: '#works', id: 'works' },
    { name: 'Impact', href: '#impact', id: 'impact' },
    { name: 'Team', href: '#team', id: 'team' },
    { name: 'Contact', href: '#contact', id: 'contact' },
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
      <nav className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Mobile Brand */}
        <Link
          href="#home"
          className="md:hidden flex items-center space-x-2.5 transition-opacity hover:opacity-85"
        >
          <div className="relative w-8 h-8 flex-shrink-0">
            <Image
              src="/assets/salford_logo_emblem.png"
              alt="Salford Cooperative Emblem"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="font-montserrat text-lg font-black tracking-widest text-white uppercase">
            SALFORD
          </span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none hover:text-[#ff264a] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Desktop Navigation Centered Logo Layout */}
        <div className="hidden md:flex items-center justify-between w-full">
          {/* Left Links */}
          <div className="flex items-center space-x-10 w-2/5 justify-end pr-10">
            {navLinksLeft.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`link-underline-menu ${
                  activeSection === link.id ? 'active' : ''
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Centered Desktop Brand Logo */}
          <div className="w-1/5 text-center flex items-center justify-center">
            <Link
              href="#home"
              className="flex items-center space-x-3 transition-opacity hover:opacity-85 group"
            >
              <div className="relative w-10 h-10 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                <Image
                  src="/assets/salford_logo_emblem.png"
                  alt="Salford Cooperative Logo"
                  fill
                  className="object-contain drop-shadow-[0_0_12px_rgba(255,215,0,0.3)]"
                  priority
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-montserrat text-xl font-black tracking-[0.22em] text-white uppercase leading-none">
                  SALFORD
                </span>
                <span className="font-montserrat text-[8px] font-bold tracking-[0.22em] text-[#ff264a] uppercase mt-1 leading-none">
                  COOPERATIVE
                </span>
              </div>
            </Link>
          </div>

          {/* Right Links */}
          <div className="flex items-center space-x-10 w-2/5 justify-start pl-10">
            {navLinksRight.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`link-underline-menu ${
                  activeSection === link.id ? 'active' : ''
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/98 border-b border-white/10 px-8 py-8 transition-all">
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
          </ul>
        </div>
      )}
    </header>
  );
}
