import React from 'react';
import { PLATFORMS } from '../data';

function PlatformBadge({ emoji, name, color }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 13px', borderRadius: 'var(--radius-full)', background: color + '1e', color, border: `1px solid ${color}30`, fontSize: 12.5, fontWeight: 800 }}>
      {emoji} {name}
    </span>
  );
}

export default function PlatformsTable() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 22 }}>
          <h3 style={{ fontSize: 19, fontWeight: 900, color: 'var(--color-gold-light)', textTransform: 'uppercase', letterSpacing: '-0.5px', marginBottom: 6 }}>
            📊 Platform-by-Platform Management
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
            Every platform gets a dedicated strategy, cadence, and goal — not copy-pasted content.
          </p>
        </div>
        <div className="reveal" style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Content Focus</th>
                <th>Posting Cadence</th>
                <th>Primary Goal</th>
              </tr>
            </thead>
            <tbody>
              {PLATFORMS.map((p) => (
                <tr key={p.name}>
                  <td><PlatformBadge {...p} /></td>
                  <td>{p.focus}</td>
                  <td style={{ color: 'var(--color-text)', fontWeight: 700 }}>{p.cadence}</td>
                  <td>{p.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
