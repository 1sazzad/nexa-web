'use client';
import React from 'react';

const items = [
  { title: 'Graph Theory', desc: 'Routes and recommendations' },
  { title: 'Statistics', desc: 'Forecasting and experiments' },
  { title: 'Functions', desc: 'Pricing and growth' },
  { title: 'Matrices', desc: 'Transformations and data systems' }
];

export default function ApplicationStrip() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">Real-world applications</h2>
      <p className="text-muted mb-4">How topics map to business and real-world problems.</p>

      <div className="app-grid-4">
        {items.map((it, idx) => (
          <div key={it.title} className="card p-6" style={{ borderRadius: 16, borderLeft: `6px solid ${['#7c3aed','#06b6d4','#60a5fa','#fb7185'][idx]}` }}>
            <div className="flex items-start gap-4">
              <div style={{ width: 72, height: 72, borderRadius: 14, background: ['#7c3aed33','#06b6d433','#60a5fa33','#fb718533'][idx], display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18 }}>{it.title.split(' ').map(s=>s[0]).join('')}</div>
              <div>
                <div className="font-semibold" style={{ color: idx === 0 ? '#7c3aed' : idx === 1 ? '#06b6d4' : idx === 2 ? '#60a5fa' : '#fb7185' }}>{it.title}</div>
                <div className="text-sm text-muted mt-1">{it.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
