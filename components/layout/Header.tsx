'use client';
import Link from 'next/link';
import React from 'react';
import { useTheme } from '../theme/ThemeProvider';

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header style={{ borderBottom: '1px solid var(--color-border)', background: 'transparent' }}>
      <div className="nexa-page-shell flex items-center justify-between py-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', color: '#fff', fontWeight: 900, fontSize: 20 }}>N</div>
            <div className="font-extrabold text-2xl" style={{ background: 'linear-gradient(90deg,var(--color-primary),var(--color-accent))', WebkitBackgroundClip: 'text', color: 'transparent' }}>Nexa</div>
          </Link>

          <nav className="hidden lg:flex gap-10 text-base text-muted items-center">
            <Link href="/subjects" className="hover:text-white">Subjects</Link>
            <Link href="/topics" className="hover:text-white">Topics</Link>
            <Link href="/contests" className="hover:text-white">Contest Arena</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {/* Search shortcut button: exact text "⌘ K Search" */}
          <button className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg header-search text-sm" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', fontWeight: 700 }}>
            <span>⌘ K Search</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-[rgba(255,255,255,0.02)] p-1 rounded-md" style={{ border: '1px solid var(--color-border)' }}>
              <button onClick={() => setTheme('light')} className={`px-2 py-1 text-sm rounded ${theme === 'light' ? 'font-semibold' : 'text-muted'}`}>Light</button>
              <button onClick={() => setTheme('dark')} className={`px-2 py-1 text-sm rounded ${theme === 'dark' ? 'font-semibold' : 'text-muted'}`}>Dark</button>
              <button onClick={() => setTheme('focus')} className={`px-2 py-1 text-sm rounded ${theme === 'focus' ? 'font-semibold' : 'text-muted'}`}>Focus/Paper</button>
            </div>

            <Link href="/login" className="px-4 py-2 rounded-md text-sm" style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.18), rgba(6,182,212,0.12))', border: '1px solid var(--color-border)', color: 'var(--color-text)', fontWeight: 800 }}>Sign in</Link>
          </div>
        </div>
      </div>
    </header>
  );
}










