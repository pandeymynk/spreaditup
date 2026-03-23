import React from 'react';
import { HERO_STATS } from '../data';

function StatPill({ value, label }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg,rgba(124,58,237,.15),rgba(91,33,182,.07))',
      border: '1px solid rgba(124,58,237,.25)',
      borderRadius: 'var(--radius-md)',
      padding: '18px 8px',
      textAlign: 'center',
    }}>
      <div className="grad-gold" style={{ fontSize: 28, fontWeight: 900, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 10, color: 'var(--color-text-faint)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', marginTop: 6 }}>
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-grid"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: '120px 24px 80px', background: 'var(--grad-hero)' }}
    >
      <div className="orb" style={{ width: 560, height: 560, background: 'rgba(124,58,237,.2)', top: -100, left: -80 }} />
      <div className="orb" style={{ width: 400, height: 400, background: 'rgba(212,160,23,.1)', top: 100, right: -60 }} />
      <div className="orb" style={{ width: 320, height: 320, background: 'rgba(91,33,182,.18)', bottom: 20, left: '46%' }} />

      <div style={{ maxWidth: 920, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2, width: '100%' }}>

        {/* Badge */}
        <div className="anim-fade-down"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 20px', borderRadius: 'var(--radius-full)', background: 'rgba(180,158,255,.1)', border: '1px solid rgba(180,158,255,.22)', color: 'var(--color-purple-light)', fontSize: 10, fontWeight: 900, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 36 }}>
          ⚡ Full-Stack Digital Marketing · Results in 90 Days
        </div>

        {/* H1 */}
        <h1 className="anim-fade-up"
          style={{ fontSize: 'clamp(3.2rem,9vw,98px)', fontWeight: 900, letterSpacing: '-3px', lineHeight: .9, textTransform: 'uppercase', color: '#fff', marginBottom: 30 }}>
          Create Once.<br />
          <span className="grad-gold">Dominate</span><br />
          <span style={{ color: 'rgba(237,233,255,.2)', fontSize: '.62em' }}>Everywhere.</span>
        </h1>

        {/* Subheadline */}
        <p className="anim-fade-up delay-2"
          style={{ color: 'var(--color-text-muted)', fontSize: 18, maxWidth: 620, margin: '0 auto 46px', lineHeight: 1.8, fontWeight: 400 }}>
          We turn your brand into a content machine — social media, paid ads, video production, SEO & offline — all under{' '}
          <strong style={{ color: 'var(--color-text-strong)', fontWeight: 700 }}>one retainer</strong>, one dashboard, one dedicated team.
        </p>

        {/* Stats */}
        <div className="anim-fade-up delay-3"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, maxWidth: 680, margin: '0 auto 46px' }}>
          {HERO_STATS.map((s) => <StatPill key={s.label} {...s} />)}
        </div>

        {/* CTAs */}
        <div className="anim-fade-up delay-4" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 44 }}>
          <button className="btn btn--primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            📞 Book Free Strategy Call →
          </button>
          <button className="btn btn--outline" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
            See Our Services
          </button>
        </div>

        {/* Trust line */}
        <div className="anim-fade-up delay-5" style={{ fontSize: 11, color: 'var(--color-text-dim)', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase' }}>
          Trusted by brands across EdTech · E-commerce · Healthcare · Real Estate
        </div>
      </div>
    </section>
  );
}
