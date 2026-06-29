'use client';
import React from 'react';

export default function ContestPreview() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">Problem-solving arena is coming</h2>
      <div className="contest-preview">
        <div className="card p-6" style={{ borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="text-center">
            <div style={{ fontSize: 48 }}>🏆</div>
            <div className="text-sm text-muted mt-2">Trophy preview</div>
            <div className="mt-3 text-sm text-muted">Coming soon</div>
          </div>
        </div>

        <div>
          <div className="card p-6" style={{ borderRadius: 16 }}>
            <div className="text-lg font-semibold">Upcoming challenge preview</div>
            <div className="text-sm text-muted mt-2">A short description of the upcoming challenge. Time-limited, curated problems.</div>
            <div className="mt-4">
              <div className="text-sm text-muted">No registration yet — coming soon</div>
            </div>
          </div>
        </div>

        <div>
          <div className="card p-6" style={{ borderRadius: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="font-semibold">What to expect</div>
              <div style={{ padding: '4px 8px', borderRadius: 8, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', fontSize: 12 }}>Coming soon</div>
            </div>
            <ul className="text-sm text-muted mt-3" style={{ listStyle: 'none', paddingLeft: 0 }}>
              <li>• Curated problem sets</li>
              <li>• Real-time leaderboard</li>
              <li>• Certificates & rewards</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
