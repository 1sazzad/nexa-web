'use client';
import React from 'react';
import { useTheme } from './ThemeProvider';

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  const next = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('focus');
    else setTheme('light');
  };

  return (
    <button onClick={next} className="px-3 py-2 rounded-md border border-transparent hover:bg-opacity-90 card">
      {theme === 'light' && '🌤️'}
      {theme === 'dark' && '🌙'}
      {theme === 'focus' && '📄'}
    </button>
  );
};

export default ThemeSwitcher;
