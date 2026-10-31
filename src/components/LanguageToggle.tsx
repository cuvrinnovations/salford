'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageToggleProps {
  className?: string;
  showIcon?: boolean;
}

export default function LanguageToggle({ className = '', showIcon = true }: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={`inline-flex items-center bg-black/85 border border-white/20 p-0.5 rounded-full backdrop-blur-md select-none transition-colors ${className}`}
      role="group"
      aria-label="Language translation switcher"
    >
      {showIcon && (
        <span className="pl-2 pr-1 text-neutral-400">
          <Globe size={13} className="text-[#ff264a]" />
        </span>
      )}

      {/* English Option */}
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2.5 py-1 rounded-full text-[10px] font-montserrat font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
          language === 'en'
            ? 'bg-[#ff264a] text-white shadow-[0_0_12px_rgba(255,38,74,0.6)]'
            : 'text-neutral-400 hover:text-white'
        }`}
        title="Switch to English"
        aria-pressed={language === 'en'}
      >
        EN
      </button>

      {/* Malayalam Option */}
      <button
        type="button"
        onClick={() => setLanguage('ml')}
        className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-bold tracking-normal transition-all duration-300 cursor-pointer ${
          language === 'ml'
            ? 'bg-[#ff264a] text-white shadow-[0_0_12px_rgba(255,38,74,0.6)]'
            : 'text-neutral-400 hover:text-white'
        }`}
        title="മലയാളത്തിലേക്ക് മാറ്റുക"
        aria-pressed={language === 'ml'}
      >
        മലയാളം
      </button>
    </div>
  );
}
