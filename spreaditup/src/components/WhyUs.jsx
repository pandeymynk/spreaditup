import React from 'react';
import { WHY_US_ITEMS } from '../data';
import SectionHeader from './ui/SectionHeader';

function WhyCard({ icon, accent, title, description, delayClass }) {
  return (
    <div className={`reveal card card--hoverable card--gold-hover ${delayClass}`}
      style={{ padding: '26px 22px', display: 'flex', gap: 16, borderLeft: `3px solid ${accent}` }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: accent + '1e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, border: `1px solid ${accent}25` }}>
        {icon}
      </div>
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 800, color: 'var(--color-text-strong)', marginBottom: 7 }}>{title}</h3>
        <p style={{ fontSize: 13.5, color: 'var(--color-text-muted)', lineHeight: 1.7, margin: 0 }}>{description}</p>
      </div>
    </div>
  );
}

const DELAY_CLASSES = ['reveal-delay-1','reveal-delay-2','reveal-delay-3','reveal-delay-4','reveal-delay-5','reveal-delay-6'];

export default function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <SectionHeader
          tag="Why Spreaditup"
          tagColor="var(--color-purple-light)"
          title={<>Your Unfair Advantage<br />in Digital Marketing</>}
          subtitle="Not another generic agency. We're specialists built for brands that want real, measurable growth — fast."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
          {WHY_US_ITEMS.map((item, i) => (
            <WhyCard key={item.title} {...item} delayClass={DELAY_CLASSES[i] || ''} />
          ))}
        </div>
      </div>
    </section>
  );
}
