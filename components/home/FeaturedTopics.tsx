'use client';
import React from 'react';

const topics = [
  { title: 'Function Graph', subject: 'Mathematics', note: 'Basics', color: 'linear-gradient(90deg, rgba(99,102,241,0.12), rgba(6,182,212,0.06))' },
  { title: 'Matrix', subject: 'Mathematics', note: 'Transforms', color: 'linear-gradient(90deg, rgba(99,102,241,0.12), rgba(6,182,212,0.06))' },
  { title: 'Probability', subject: 'Statistics', note: 'Distributions', color: 'linear-gradient(90deg, rgba(56,189,248,0.08), rgba(99,102,241,0.06))' },
  { title: 'Graph Theory', subject: 'Computer Science', note: 'Networks', color: 'linear-gradient(90deg, rgba(99,102,241,0.08), rgba(139,92,246,0.06))' },
  { title: 'Market Sizing', subject: 'Business', note: 'Estimation', color: 'linear-gradient(90deg, rgba(236,72,153,0.06), rgba(99,102,241,0.04))' }
];

export default function FeaturedTopics() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">Featured topics</h2>
      <p className="text-muted mb-4">Some topics are available now. Others are planned.</p>

      <div className="featured-grid-5">
        {topics.map((t) => (
          <div key={t.title} className="card p-5" style={{ borderRadius: 16 }}>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-md flex items-center justify-center font-semibold" style={{ background: t.color, fontSize: 18 }}>
                {/* small diagram placeholder */}
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="6" width="28" height="28" rx="6" fill="rgba(255,255,255,0.03)" />
                  <text x="50%" y="55%" textAnchor="middle" fontSize="12" fill="white">{t.title.split(' ').map(s=>s[0]).slice(0,2).join('')}</text>
                </svg>
              </div>
              <div>
                <div className="font-semibold">{t.title}</div>
                <div className="text-sm text-muted mt-1">{t.subject} · {t.note}</div>
                <div className="mt-2 text-sm text-muted">Short visual preview and summary for the topic.</div>
                <div className="mt-3 flex gap-2">
                  <div className="p-1 px-2 rounded-md" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>Badge</div>
                  <div className="p-1 px-2 rounded-md" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>Tag</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
