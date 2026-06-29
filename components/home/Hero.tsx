'use client';
import React from 'react';

const chips = [
  'Function Graph',
  'Matrix',
  'Probability',
  'Graph Theory',
  'Market Sizing'
];

export default function Hero() {
  return (
    <section className="card p-8" style={{ borderRadius: '20px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start" style={{ gridTemplateColumns: '52% 48%' }}>
        <div>
          <h1 className="h1-hero">Search any concept. Learn it <span style={{ color: 'var(--color-accent)' }}>visually</span>. Apply it to <span style={{ color: 'var(--color-primary)' }}>real problems</span>.</h1>
          <p className="mt-4 text-muted max-w-2xl text-lg">Nexa helps students understand STEM and business topics with clear explanations, formulas, examples, real-life applications, and challenge-ready learning.</p>

          <div className="mt-6 flex gap-6 items-start">
            <div className="flex-1">
              <input className="input-search" placeholder="Search any STEM or business concept... (Try: Function Graph)" style={{ width: '100%', padding: '1.2rem 1rem', fontSize: 18, borderRadius: 14 }} />
              <div className="mt-3 flex flex-wrap gap-2">
                {chips.map((c) => (
                  <button key={c} className="chip">{c}</button>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                <button className="px-6 py-3 rounded-lg font-semibold" style={{ background: 'var(--color-primary)', color: '#fff' }}>Start learning</button>
                <button className="px-5 py-3 rounded-lg border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>Explore subjects</button>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="card p-6" style={{ borderRadius: 22 }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted">Function Graph</div>
                <div className="font-semibold text-xl">Function Graph</div>
                <div className="text-sm text-muted">Mathematics · Basics · Beginner</div>
              </div>
              <div className="flex items-center gap-3">
                <button style={{ background: 'transparent', border: '1px solid var(--color-border)', padding: '8px 10px', borderRadius: 10 }}>★</button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
                <div className="text-sm text-muted">Formula</div>
                <div className="font-mono font-semibold mt-1">f(x) = x² + 2x + 1</div>
                <div className="text-sm text-muted mt-2">Parabola with vertex at (-1,0)</div>
              </div>

              <div className="p-3 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.03), rgba(6,182,212,0.03))', border: '1px solid var(--color-border)', minHeight: 140 }}>
                {/* simple SVG parabola */}
                <svg width="100%" height="100%" viewBox="0 0 200 120" preserveAspectRatio="none">
                  <path d="M0 100 Q50 20 100 80 T200 40" stroke="var(--color-primary)" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <circle cx="100" cy="80" r="3.5" fill="var(--color-accent)" />
                </svg>
              </div>

              <div className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
                <div className="text-sm text-muted">Real-world</div>
                <div className="font-semibold mt-1">Pricing & Growth</div>
                <div className="text-sm text-muted mt-2">Modeling revenue changes with price functions</div>
              </div>

              <div className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
                <div className="text-sm text-muted">Business use case</div>
                <div className="font-semibold mt-1">How functions model pricing and growth</div>
                <div className="text-sm text-muted mt-2">Short explanation of how function graphs are used in pricing models and forecasting.</div>
              </div>
            </div>

            <div className="mt-4">
              <button className="w-full px-4 py-3 rounded-md font-semibold" style={{ background: 'transparent', border: '1px solid var(--color-border)' }}>View full topic</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
