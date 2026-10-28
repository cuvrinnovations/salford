'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinksLeft = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Divisions', href: '#services' },
  ];

  const navLinksRight = [
    { name: 'Works', href: '#works' },
    { name: 'Impact', href: '#impact' },
    { name: 'Contact', href: '#contact' },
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
          className="md:hidden font-montserrat text-lg font-black tracking-widest text-white uppercase"
        >
          SALFORD
        </Link>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none"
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
                className="link-underline-menu text-white hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Centered Desktop Brand Logo */}
          <div className="w-1/5 text-center">
            <Link
              href="#home"
              className="font-montserrat text-xl lg:text-2xl font-black tracking-[0.25em] text-white uppercase transition-opacity hover:opacity-80"
            >
              SALFORD
            </Link>
          </div>

          {/* Right Links */}
          <div className="flex items-center space-x-10 w-2/5 justify-start pl-10">
            {navLinksRight.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="link-underline-menu text-white hover:text-white"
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
                  className="font-montserrat text-sm font-bold tracking-widest text-white uppercase block py-2 hover:text-neutral-400 transition-colors"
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
