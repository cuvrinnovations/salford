'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageToggleProps {
  className?: string;
  showIcon?: boolean;
}

export default function LanguageToggle({ className = '', showIcon = true }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();

  // If English is active, show "മലയാളം" to indicate clicking switches to Malayalam.
  // If Malayalam is active, show "English" to indicate clicking switches to English.
  const targetLabel = language === 'en' ? 'മലയാളം' : 'English';
  const targetTitle = language === 'en' ? 'മലയാളത്തിലേക്ക് മാറ്റുക' : 'Switch to English';

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/85 hover:bg-[#FF5C00]/15 text-neutral-200 hover:text-white border border-white/20 hover:border-[#FF5C00] rounded-full backdrop-blur-md transition-all duration-300 cursor-pointer group shadow-sm hover:shadow-[0_0_12px_rgba(255,92,0,0.35)] select-none shrink-0 ${className}`}
      title={targetTitle}
      aria-label={targetTitle}
    >
      {showIcon && (
        <Globe
          size={12}
          className="text-[#FF5C00] group-hover:rotate-45 transition-transform duration-300 shrink-0"
        />
      )}
      <span className="text-[10px] xl:text-[11px] font-bold tracking-wider group-hover:text-[#FF5C00] transition-colors leading-none">
        {targetLabel}
      </span>
    </button>
  );
}
