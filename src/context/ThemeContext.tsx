'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type AccentTheme = 'red' | 'white';

interface ThemeContextType {
  theme: AccentTheme;
  setTheme: (theme: AccentTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'red',
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AccentTheme>('red');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('salford-accent-theme') as AccentTheme | null;
    if (saved === 'white' || saved === 'red') {
      setThemeState(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'red');
    }
  }, []);

  const setTheme = (newTheme: AccentTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('salford-accent-theme', newTheme);
    } catch {
      // Ignore storage errors in private browsing
    }
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const toggleTheme = () => {
    setTheme(theme === 'red' ? 'white' : 'red');
  };

  return (
    <ThemeContext.Provider value={{ theme: mounted ? theme : 'red', setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
