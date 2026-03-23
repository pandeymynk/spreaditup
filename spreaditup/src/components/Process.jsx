import React from 'react';
import { PROCESS_STEPS } from '../data';
import SectionHeader from './ui/SectionHeader';

function ProcessStep({ number, icon, title, description, delayClass }) {
  return (
    <div className={`reveal card ${delayClass}`} style={{ padding: '34px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', fontSize: 80, fontWeight: 900, color: 'rgba(180,158,255,.06)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>
        {number}
      </div>
      <div style={{ width: 66, height: 66, borderRadius: 18, background: 'rgba(124,58,237,.18)', border: '1px solid rgba(124,58,237,.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 20px', position: 'relative', zIndex: 2, boxShadow: '0 0 28px rgba(124,58,237,.2)' }}>
        {icon}
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 900, color: 'var(--color-text-strong)', textTransform: 'uppercase', letterSpacing: '-0.4px', marginBottom: 10 }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
        {description}
      </p>
    </div>
  );
}

const DELAY_CLASSES = ['reveal-delay-1','reveal-delay-2','reveal-delay-3','reveal-delay-4'];

export default function Process() {
  return (
    <section id="process" className="section section--dark">
      <div className="container">
        <SectionHeader
          tag="How It Works"
          tagColor="var(--color-teal)"
          title="Our 4-Step Growth Process"
          subtitle="A proven system that goes from zero to results in 30 days — built for speed without sacrificing quality."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, position: 'relative' }}>
          <div className="hide-mobile" style={{ position: 'absolute', top: 48, left: '12.5%', right: '12.5%', height: 2, background: 'linear-gradient(90deg,rgba(124,58,237,.4),rgba(212,160,23,.4))', zIndex: 0 }} />
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStep key={step.number} {...step} delayClass={DELAY_CLASSES[i] || ''} />
          ))}
        </div>
      </div>
    </section>
  );
}
