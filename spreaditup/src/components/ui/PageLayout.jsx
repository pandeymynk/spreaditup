import React from 'react';
import { Link } from 'react-router-dom';

export default function PageLayout({ tag, tagColor = 'var(--color-purple-light)', title, subtitle, children }) {
  return (
    <div style={{ paddingTop: 88 }}>
      {/* ── Banner ─────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', overflow: 'hidden', padding: '80px 24px 72px', background: 'linear-gradient(180deg,#1a1535 0%,var(--color-bg) 100%)', textAlign: 'center' }}>
        <div className="orb" style={{ width: 400, height: 400, background: 'rgba(124,58,237,.16)', top: -80, left: -60 }} />
        <div className="orb" style={{ width: 300, height: 300, background: 'rgba(212,160,23,.08)', top: 0, right: -40 }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'center', marginBottom: 24, fontSize: 11.5, color: 'var(--color-text-faint)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>
            <Link to="/" style={{ color: 'var(--color-purple-light)', textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-purple-light)'}>Home</Link>
            <span>›</span>
            <span>{title}</span>
          </div>
          {tag && <div style={{ fontSize: 10, fontWeight: 900, color: tagColor, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 12 }}>{tag}</div>}
          <h1 style={{ fontSize: 'clamp(28px,5vw,56px)', fontWeight: 900, color: 'var(--color-text-strong)', letterSpacing: '-1.5px', textTransform: 'uppercase', lineHeight: 1.08, marginBottom: subtitle ? 16 : 0 }}>
            {title}
          </h1>
          {subtitle && (
            <p style={{ fontSize: 16, color: 'var(--color-text-muted)', maxWidth: 540, margin: '0 auto', lineHeight: 1.8 }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {/* ── Body ──────────────────────────────────────────────────── */}
      <div className="container" style={{ maxWidth: 860, padding: '64px 24px 96px' }}>
        {children}
      </div>
    </div>
  );
}
