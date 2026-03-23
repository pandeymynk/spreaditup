import React from 'react';
import { RESULTS_STATS } from '../data';
import SectionHeader from './ui/SectionHeader';

function StatCard({ value, label, sub, delayClass }) {
  return (
    <div className={`reveal ${delayClass}`}
      style={{ textAlign: 'center', background: 'rgba(255,255,255,.08)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,.14)', borderRadius: 20, padding: '38px 20px' }}>
      <div className="grad-gold" style={{ fontSize: 'clamp(42px,6vw,72px)', fontWeight: 900, lineHeight: 1, letterSpacing: '-2px' }}>
        {value}
      </div>
      <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 12, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', fontWeight: 500 }}>{sub}</div>
    </div>
  );
}

const DELAY_CLASSES = ['reveal-delay-1','reveal-delay-2','reveal-delay-3','reveal-delay-4'];

export default function Results() {
  return (
    <section id="results" className="section"
      style={{ background: 'linear-gradient(135deg,#2d1b6e,#1a1650,#0f0d32)', position: 'relative', overflow: 'hidden' }}>
      <div className="orb" style={{ width: 400, height: 400, background: 'rgba(212,160,23,.12)', top: -60, right: -60 }} />
      <div className="orb" style={{ width: 300, height: 300, background: 'rgba(124,58,237,.25)', bottom: -40, left: -40 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <SectionHeader
          tag="Proven Results"
          tagColor="#fde68a"
          title="Numbers That Matter."
          subtitle="No vanity metrics. Every number tied directly to growth, leads, and real business outcomes."
          subtitleStyle={{ color: 'rgba(255,255,255,.6)' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20, marginBottom: 36 }}>
          {RESULTS_STATS.map((stat, i) => (
            <StatCard key={stat.label} {...stat} delayClass={DELAY_CLASSES[i] || ''} />
          ))}
        </div>

        <div className="reveal"
          style={{ background: 'rgba(0,0,0,.25)', border: '1px solid rgba(212,160,23,.25)', borderRadius: 'var(--radius-md)', padding: '24px 28px', display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 22 }}>📊</span>
          <div>
            <div style={{ fontWeight: 900, color: '#fff', marginBottom: 5, fontSize: 15 }}>Live Shared Dashboard — Always On</div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,.6)', lineHeight: 1.7, margin: 0 }}>
              Follower growth, engagement rate, reel views, leads generated, CPL, ROAS, and local search rankings — all updated in real time. You own the data, always.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
