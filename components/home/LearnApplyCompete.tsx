'use client';
import React from 'react';

export default function LearnApplyCompete() {
  const items = [
    { title: 'Learn', desc: 'Concepts, formulas, visuals', accent: 'var(--color-primary)', badges: ['Concepts', 'Formulas', 'Visuals'] },
    { title: 'Apply', desc: 'Real-world, business, applications', accent: 'var(--color-accent)', badges: ['Real-world', 'Business', 'Applications'] },
    { title: 'Compete', desc: 'Curated challenges — coming soon', accent: 'transparent', badges: ['Practice', 'Challenges', 'Leaderboards'] }
  ];

  return (
    <div className="lac-row" style={{ width: '100%' }}>
      {items.map((it, idx) => (
        <div key={it.title} className="lac-card card p-6" style={{ borderRadius: 20, borderLeft: `6px solid ${it.accent !== 'transparent' ? it.accent : 'transparent'}`, minWidth: 0 }}>
          <div className="flex items-start gap-4">
            <div style={{ width: 72, height: 72, borderRadius: 999, background: it.accent !== 'transparent' ? `linear-gradient(90deg, ${it.accent}, rgba(255,255,255,0.02))` : 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26 }}>{it.title[0]}</div>
            <div>
              <div className="font-semibold text-xl">{it.title}</div>
              <div className="text-sm text-muted mt-1">{it.desc}</div>
              <div className="mt-3 flex gap-2 flex-wrap">
                {it.badges.map(b => (
                  <div key={b} className="p-1 px-2 rounded-md" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)', fontSize: 12 }}>{b}</div>
                ))}
              </div>
            </div>
          </div>

          {idx < items.length - 1 && (
            <div style={{ position: 'absolute', right: -24, top: '50%', transform: 'translateY(-50%)' }} className="hidden md:block">
              <svg className="lac-arrow" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 12h30" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round"/><path d="M24 6l6 6-6 6" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          )}

          {it.title === 'Compete' && (
            <div style={{ position: 'absolute', right: 12, top: 12 }}>
              <div style={{ padding: '6px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', fontSize: 12 }}>Coming soon</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
