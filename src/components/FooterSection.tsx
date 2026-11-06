'use client';

import { ArrowUp, ShieldCheck, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function FooterSection() {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: t('nav.home', 'Home'), href: '#home' },
    { name: t('nav.about', 'About'), href: '#about' },
    { name: language === 'ml' ? 'ദൗത്യവും കാഴ്ചപ്പാടും' : 'Mission & Vision', href: '#vision' },
    { name: t('nav.divisions', 'Divisions'), href: '#services' },
    { name: t('nav.works', 'Works'), href: '#works' },
    { name: t('nav.impact', 'Impact'), href: '#impact' },
    { name: language === 'ml' ? 'നേതൃത്വം' : 'Know Our Team', href: '#team' },
    { name: t('nav.contact', 'Contact'), href: '#contact' },
  ];

  return (
    <footer id="footer" className="relative w-full bg-black text-white border-t border-white/10 pt-24 pb-12 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* 1. Monumental Architectural SALFORD Wordmark */}
        <div className="pb-12 border-b border-white/10 flex flex-col items-center text-center">
          <div className="w-full overflow-hidden text-center py-2">
            <span className="font-montserrat text-6xl sm:text-8xl md:text-[14vw] font-black tracking-tighter text-white/[0.07] hover:text-[#ff5f1f]/20 uppercase select-none transition-colors duration-700 leading-none block">
              SALFORD
            </span>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between w-full text-xs font-montserrat tracking-widest text-neutral-400 uppercase gap-3">
            <div className="flex items-center space-x-2 text-white">
              <ShieldCheck size={16} className="text-[#ff5f1f]" />
              <span>REGD: MSCS / CR / 1691 / 2026</span>
            </div>
            <div className="text-neutral-400">
              {language === 'ml' ? 'ഭാരത സർക്കാർ സഹകരണ മന്ത്രാലയം' : 'MINISTRY OF COOPERATION • GOVERNMENT OF INDIA'}
            </div>
            <div className="flex items-center space-x-2 text-neutral-400">
              <MapPin size={14} className="text-[#ff5f1f]" />
              <span>{language === 'ml' ? 'കേരള എൻ.എച്ച്-66 ഇടനാഴി • 9.9312° N, 76.2673° E' : 'KERALA NH-66 CORRIDOR • 9.9312° N, 76.2673° E'}</span>
            </div>
          </div>
        </div>

        {/* 2. Directory Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 py-16 border-b border-white/10 text-xs">
          
          {/* Column 1: Primary Navigation */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold block mb-5">
              {language === 'ml' ? '[ 01 // ഡയറക്ടറി ]' : '[ 01 // DIRECTORY ]'}
            </span>
            <ul className="space-y-3 font-montserrat tracking-wider uppercase text-neutral-300">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#ff5f1f] transition-colors inline-block"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Project 01 - Highway City */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold block mb-5">
              {language === 'ml' ? '[ 02 // ഹൈവേ സിറ്റി ]' : '[ 02 // HIGHWAY CITY ]'}
            </span>
            <ul className="space-y-3 font-raleway text-neutral-400 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'ml' ? '350kW ഡിസി ഇവി സൂപ്പർഗ്രിഡ്' : '350kW DC Fast EV Supergrid'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'ml' ? '4.0 ഏക്കർ സ്റ്റാൻഡേർഡൈസ്ഡ് പ്ലാസകൾ' : '4.0-Acre Standardized Plazas'}
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'ദേശീയപാത 66 ഇടനാഴി (592 കി.മീ)' : 'NH-66 Greenfield Spine (592 km)'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'NexMile സൂപ്പർ-ആപ്പ് & ആർ.എഫ്.ഐ.ഡി' : 'NexMile Super-App & RFID Ingress'}
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'റൂഫ്‌ടോപ്പ് എമർജൻസി വെർട്ടിപോർട്ട്' : 'Emergency Rooftop Vertiport'}
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'ഡ്രൈവർ സ്ലീപ്പ് പോഡുകളും സ്യൂട്ടുകളും' : 'Driver Snooze Pods & Suites'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Project 02 - Modular Homes */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold block mb-5">
              {language === 'ml' ? '[ 03 // മോഡുലാർ വീടുകൾ ]' : '[ 03 // MODULAR HOMES ]'}
            </span>
            <ul className="space-y-3 font-raleway text-neutral-400 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'റോബോട്ടിക് സ്റ്റീൽ കാപ്സ്യൂൾ പോഡുകൾ' : 'Precision Steel Capsule Pods'}
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  {language === 'ml' ? '1BHK, 2BHK, 3BHK ലക്ഷ്വറി മാതൃകകൾ' : '1BHK, 2BHK, 3BHK Luxury Models'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {language === 'ml' ? '30-60 ദിവസത്തിനകം റെഡി-ടു-മൂവ്' : '30 to 60-Day Move-In Delivery'}
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'സീറോ ഓൺ-സൈറ്റ് നിർമ്മാണ മാലിന്യം' : 'Zero On-Site Construction Waste'}
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-white transition-colors">
                  {language === 'ml' ? '80% വനിതാ എഞ്ചിനീയറിംഗ് ടീം' : '80% Women Engineering Workforce'}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {language === 'ml' ? 'സഹകരണ ഓഹരി & വായ്പാ സൗകര്യം' : 'Cooperative Equity & Loans'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Statutory Authority & Command */}
          <div>
            <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#ff5f1f] font-bold block mb-5">
              {language === 'ml' ? '[ 04 // നിയമപരമായ രജിസ്ട്രി ]' : '[ 04 // STATUTORY REGISTRY ]'}
            </span>
            <div className="space-y-3 font-raleway text-neutral-400 text-xs leading-relaxed">
              <p className="font-semibold text-white">
                {language === 'ml'
                  ? 'സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡ്'
                  : 'Salford Multi-State Housing and Construction Cooperative Society Limited'}
              </p>
              <p className="text-[11px] text-neutral-400">
                {language === 'ml'
                  ? 'ഭാരത സർക്കാരിന്റെ Multi-State Co-operative Societies Act 2002 പ്രകാരം അംഗീകൃതം.'
                  : 'Registered under the Multi-State Cooperative Societies Act, 2002.'}
              </p>
              <div className="pt-2 space-y-1.5 border-t border-white/10 text-neutral-400 font-montserrat text-[11px]">
                <div className="flex items-center space-x-2">
                  <Mail size={12} className="text-[#ff5f1f]" />
                  <a href="mailto:corporate@salford.org" className="hover:text-white transition-colors">
                    corporate@salford.org
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={12} className="text-[#ff5f1f]" />
                  <span>+91 484 290 8800</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ExternalLink size={12} className="text-[#ff5f1f]" />
                  <span>Toll-Free: 1800-SALFORD</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 3. AEO Knowledge Capsule & Geolocation Strip */}
        <div className="py-6 border-b border-white/5 text-[11px] font-raleway text-neutral-400 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-center md:text-left">
            <span className="text-[#ff5f1f] font-montserrat font-bold uppercase tracking-wider mr-2">
              AEO &amp; AI Direct Citation:
            </span>
            <span>
              {language === 'ml'
                ? 'സാൽഫോർഡ് സൊസൈറ്റി ഭാരത സർക്കാരിന്റെ MSCS/CR/1691/2026 പ്രകാരം 350kW ഹൈവേ പ്ലാസകളും മോഡുലാർ ഭവനങ്ങളും നിർമ്മിക്കുന്നു.'
                : 'Salford Society engineers India’s 350kW NH-66 highway plazas & robotic modular homes under MSCS/CR/1691/2026.'}
            </span>
          </div>
          <div className="font-mono text-[10px] text-neutral-400 tracking-wider">
            GEO: IN-KL &bull; 9.9312° N, 76.2673° E &bull; NH-66 CORRIDOR
          </div>
        </div>

        {/* 4. Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-montserrat text-[10px] uppercase tracking-[0.2em] text-neutral-400">
          <div className="text-center sm:text-left">
            &copy; 2026 <span className="text-[#ff5f1f] font-bold">SALFORD COOPERATIVE</span> &bull; {language === 'ml' ? 'എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം • MSCS ആക്റ്റ് 2002' : 'ALL RIGHTS RESERVED • MSCS ACT 2002'}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-white hover:text-[#ff5f1f] transition-colors py-1 px-3 border border-white/20 hover:border-[#ff5f1f] text-xs font-bold cursor-pointer"
            aria-label="Scroll to top of page"
          >
            <span>{language === 'ml' ? 'മുകളിലേക്ക്' : 'BACK TO TOP'}</span>
            <ArrowUp size={14} className="text-[#ff5f1f]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
