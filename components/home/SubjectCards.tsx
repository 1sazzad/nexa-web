import React from 'react';
import Link from 'next/link';

export default function SubjectCards() {
  const subjects = [
    { key: 'Mathematics', desc: 'Algebra, Calculus, Functions', color: 'linear-gradient(135deg, rgba(99,102,241,0.16), rgba(6,182,212,0.08))' },
    { key: 'Physics', desc: 'Mechanics, Optics, Modern Physics', color: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(6,182,212,0.06))' },
    { key: 'Statistics', desc: 'Probability, Inference, Data', color: 'linear-gradient(135deg, rgba(56,189,248,0.12), rgba(99,102,241,0.06))' },
    { key: 'Computer Science', desc: 'Algorithms, Data Structures', color: 'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(99,102,241,0.04))' },
    { key: 'Business / Product', desc: 'Market sizing, Case studies', color: 'linear-gradient(135deg, rgba(236,72,153,0.10), rgba(99,102,241,0.04))' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">Explore by subject</h2>
      <p className="text-muted mb-4">Use subjects to navigate topics. Some subjects are coming soon.</p>

      <div className="subject-grid-5">
        {subjects.map((s) => (
          <Link key={s.key} href={`/subjects/${s.key.toLowerCase().replace(/\s+/g, '-')}`} className="block card p-6" style={{ borderRadius: 18 }}>
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-lg flex items-center justify-center" style={{ background: s.color, fontWeight: 800, fontSize: 18 }}>
                {s.key.split(' ').map(p=>p[0]).slice(0,2).join('')}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-lg">{s.key}</div>
                <div className="text-sm text-muted mt-1">{s.desc}</div>
              </div>
              <div className="text-sm text-muted self-start">{s.key === 'Business / Product' ? 'Coming soon' : 'Explore'}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
