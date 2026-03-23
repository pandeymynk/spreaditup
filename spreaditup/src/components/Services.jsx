import React from 'react';
import { SERVICES } from '../data';
import SectionHeader from './ui/SectionHeader';

function ServiceCard({ emoji, accent, title, description, tags, delayClass }) {
  return (
    <div className={`reveal card card--hoverable ${delayClass}`}
      style={{ padding: '30px 26px', borderLeft: `3px solid ${accent}` }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: accent + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 18 }}>
        {emoji}
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 800, color: 'var(--color-text-strong)', marginBottom: 10, letterSpacing: '-0.4px' }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: 16 }}>
        {description}
      </p>
      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
        {tags.map((tag) => (
          <span key={tag} style={{ fontSize: 11, fontWeight: 700, padding: '4px 11px', borderRadius: 'var(--radius-full)', background: accent + '1a', color: accent, border: `1px solid ${accent}30`, letterSpacing: '0.4px' }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

const DELAY_CLASSES = ['reveal-delay-1','reveal-delay-2','reveal-delay-3','reveal-delay-4','reveal-delay-5','reveal-delay-6'];

export default function Services() {
  return (
    <section id="services" className="section" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,rgba(124,58,237,.5),transparent)' }} />
      <div className="container">
        <SectionHeader
          tag="What We Do"
          title={<>Everything Your Brand Needs.<br /><span style={{ color: 'rgba(237,233,255,.3)', fontSize: '.7em' }}>Under One Roof.</span></>}
          subtitle="From content creation to paid ads, graphic design to local SEO — one team handles it all so you never juggle vendors again."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} {...service} delayClass={DELAY_CLASSES[i] || ''} />
          ))}
        </div>
      </div>
    </section>
  );
}
