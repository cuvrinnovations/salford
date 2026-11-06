'use client';

import { useTheme } from '@/context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={`inline-flex items-center bg-black/80 border border-white/20 p-0.5 rounded-full backdrop-blur-md select-none transition-colors ${className}`}
      role="group"
      aria-label="Color theme switcher"
    >
      {/* Current Neon Orange Option */}
      <button
        type="button"
        onClick={() => setTheme('red')}
        className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-montserrat font-bold uppercase tracking-wider transition-all duration-300 ${
          theme === 'red'
            ? 'bg-[#ff5f1f] text-white shadow-[0_0_12px_rgba(255,95,31,0.6)]'
            : 'text-neutral-400 hover:text-white'
        }`}
        title="Neon Orange Accent"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
        <span>Orange</span>
      </button>

      {/* White Option */}
      <button
        type="button"
        onClick={() => setTheme('white')}
        className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-montserrat font-bold uppercase tracking-wider transition-all duration-300 ${
          theme === 'white'
            ? 'bg-white text-black font-extrabold shadow-[0_0_12px_rgba(255,255,255,0.7)]'
            : 'text-neutral-400 hover:text-white'
        }`}
        title="Pure White Accent"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-black inline-block" />
        <span>White</span>
      </button>
    </div>
  );
}
