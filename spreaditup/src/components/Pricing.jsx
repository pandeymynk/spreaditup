import React from 'react';
import { PRICING_PLANS, PRICING_NOTES } from '../data';
import SectionHeader from './ui/SectionHeader';

function PricingCard({ tier, price, per, isPopular, accentColor, tagline, features, delayClass }) {
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className={`reveal pricing-wrap ${delayClass}`}
      style={{
        borderRadius: 'var(--radius-xl)', padding: '34px 28px', position: 'relative',
        background: isPopular ? 'linear-gradient(145deg,#6d28d9,#4c1d95)' : 'var(--color-bg-card)',
        border: `1px solid ${isPopular ? 'rgba(124,58,237,.5)' : accentColor + '35'}`,
        transform: isPopular ? 'scale(1.04)' : 'scale(1)',
        boxShadow: isPopular ? '0 0 0 1px rgba(124,58,237,.25), 0 32px 64px rgba(0,0,0,.5)' : 'none',
      }}>

      {isPopular && <div className="pricing-popular-badge">⭐ MOST POPULAR</div>}

      <div style={{ fontSize: 10, fontWeight: 900, color: isPopular ? '#c4b5fd' : accentColor, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6 }}>
        {tier}
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, marginBottom: 5 }}>
        <span style={{ fontSize: 46, fontWeight: 900, color: '#fff', letterSpacing: '-2px', lineHeight: 1 }}>{price}</span>
        <span style={{ fontSize: 16, color: isPopular ? '#c4b5fd' : 'var(--color-text-faint)', marginBottom: 7 }}>{per}</span>
      </div>

      <div style={{ fontSize: 12, color: isPopular ? '#D4A017' : 'var(--color-text-faint)', fontWeight: 700, marginBottom: 24 }}>
        {tagline}
      </div>

      <div style={{ height: 1, background: isPopular ? 'rgba(255,255,255,.18)' : 'var(--color-border)', marginBottom: 24 }} />

      <ul style={{ display: 'flex', flexDirection: 'column', gap: 11, marginBottom: 28 }}>
        {features.map((f) => (
          <li key={f} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 13.5, color: isPopular ? '#e9e3ff' : 'var(--color-text-muted)', lineHeight: 1.55 }}>
            <span style={{ color: isPopular ? '#F5C842' : accentColor, fontWeight: 900, flexShrink: 0, marginTop: 1 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>

      <button onClick={scrollToContact}
        style={{ width: '100%', padding: '14px', borderRadius: 12, fontSize: 12, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', cursor: 'pointer', transition: 'all .2s', fontFamily: 'Outfit,sans-serif',
          background: isPopular ? 'linear-gradient(135deg,#D4A017,#F5C842)' : 'transparent',
          color: isPopular ? '#000' : accentColor,
          border: isPopular ? 'none' : `1px solid ${accentColor}45`,
        }}
        onMouseEnter={(e) => { if (!isPopular) { e.currentTarget.style.background = accentColor; e.currentTarget.style.color = '#fff'; }}}
        onMouseLeave={(e) => { if (!isPopular) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = accentColor; }}}>
        {isPopular ? 'Get Started — Growth ↗' : `Choose ${tier}`}
      </button>
    </div>
  );
}

function NoteCard({ icon, label, description }) {
  return (
    <div style={{ background: 'rgba(255,255,255,.04)', border: '1px solid var(--color-border)', borderRadius: 12, padding: '16px 18px', display: 'flex', gap: 12 }}>
      <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
      <div>
        <div style={{ fontSize: 11, fontWeight: 900, color: 'var(--color-text-strong)', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{description}</div>
      </div>
    </div>
  );
}

const DELAY_CLASSES = ['reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

export default function Pricing() {
  return (
    <section id="pricing" className="section section--dark">
      <div className="container">
        <SectionHeader
          tag="Investment & Packages"
          tagColor="var(--color-gold-light)"
          title="Transparent, Tiered Pricing"
          subtitle="All packages include a shared live analytics dashboard, bi-weekly strategy calls, and weekly progress updates. Ad spend is billed directly to you by Meta/Google."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20, alignItems: 'start', marginBottom: 24 }}>
          {PRICING_PLANS.map((plan, i) => (
            <PricingCard key={plan.tier} {...plan} delayClass={DELAY_CLASSES[i] || ''} />
          ))}
        </div>
        <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
          {PRICING_NOTES.map((note) => <NoteCard key={note.label} {...note} />)}
        </div>
      </div>
    </section>
  );
}
