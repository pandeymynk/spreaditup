import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/ui/PageLayout';
import { CONTACT_INFO } from '../data';

const STATS = [
  { val: '50+',  label: 'Brands Served'     },
  { val: '10×',  label: 'Content Output'    },
  { val: '90',   label: 'Day Results'       },
  { val: '3×',   label: 'Lower CPL'        },
];

const VALUES = [
  { icon: '🎯', accent: '#7c3aed', title: 'Results First',       desc: 'Every strategy, every post, every rupee spent is tied to a measurable outcome — leads, enrollments, footfall, or revenue.' },
  { icon: '🔍', accent: '#0d9488', title: 'Radical Transparency', desc: 'You always know what\'s happening. Live dashboards, weekly updates, and monthly calls — no surprises, no excuses.' },
  { icon: '⚡', accent: '#f59e0b', title: 'Speed & Consistency', desc: 'We move fast without cutting corners. Your brand shows up every single day, on every platform, without you lifting a finger.' },
  { icon: '🧠', accent: '#e11d48', title: 'Niche Expertise',     desc: 'We study your audience obsessively. Every piece of content is built for the people you\'re trying to reach — not templated filler.' },
];

const TEAM = [
  // { emoji: '👨‍💼', name: 'Sawan Manhas', role: 'Founder & Strategist'   },
  { emoji: '🎬', name: 'Creative Team',  role: 'Video & Content'         },
  { emoji: '📢', name: 'Ads Team',       role: 'Performance Marketing'   },
  { emoji: '🎨', name: 'Design Team',    role: 'Graphic & Brand Design'  },
];

export default function AboutUs() {
  return (
    <PageLayout
      tag="Our Story"
      tagColor="var(--color-gold)"
      title="About Spreaditup"
      subtitle="We're a full-stack digital marketing agency from Jammu, India — built to help brands create once and dominate everywhere."
    >

      {/* ── Our Story ─────────────────────────────────────────────── */}
      <div className="prose">
        <h2>Who We Are</h2>
        <p>
          Spreaditup was founded with a simple observation: most brands have great content — webinars, podcasts, lecture videos, live events — that is watched once and then completely forgotten. Hours of effort reaching a fraction of the audience it deserves.
        </p>
        <p>
          We built a system to change that. <strong>One team. One retainer. Every platform managed.</strong> We take your existing content and your new content, and we turn it into a relentless content machine — Reels, Shorts, carousels, ads, email, SEO — all branded, all consistent, all measurable.
        </p>
        <p>
          Based in <strong>Jammu, India</strong>, we work with EdTech companies, coaching institutes, e-commerce brands, healthcare providers, real estate firms, and fast-growing businesses across India who want to build a serious digital presence without hiring five different vendors.
        </p>

        <div className="highlight-box">
          <p>
            <strong>"We don't chase vanity metrics. Every campaign we run is tied directly to leads, conversions, or footfall — and you see every number in real time."</strong>
          </p>
        </div>
      </div>

      {/* ── Stats ─────────────────────────────────────────────────── */}
      <div className="about-stats">
        {STATS.map((s) => (
          <div key={s.label} className="about-stat">
            <div className="about-stat-val grad-gold">{s.val}</div>
            <div className="about-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Mission ───────────────────────────────────────────────── */}
      <div className="prose">
        <h2>Our Mission</h2>
        <p>
          To make high-quality, consistent digital marketing accessible to every serious brand in India — without the complexity of managing multiple agencies, tools, and freelancers.
        </p>
        <p>
          We believe growth should be systematic, not chaotic. Every client gets a dedicated team, a live dashboard, and a strategy built specifically for their audience and industry.
        </p>

        <h2>What We Do</h2>
        <ul>
          <li>Social media management across Instagram, LinkedIn, YouTube, and Facebook</li>
          <li>Video editing, reel production, and long-form content repurposing</li>
          <li>Meta Ads and Google Ads management with weekly CPL optimisation</li>
          <li>Graphic design — from ad creatives to brochures and standees</li>
          <li>Local SEO and Google My Business management</li>
          <li>Event promotion, WhatsApp campaigns, and offline collateral</li>
        </ul>
      </div>

      {/* ── Our Values ────────────────────────────────────────────── */}
      <div className="prose">
        <h2>Our Values</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14, marginBottom: 48 }}>
        {VALUES.map((v) => (
          <div key={v.title} className="card" style={{ padding: '22px 20px', borderLeft: `3px solid ${v.accent}` }}>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <div style={{ fontSize: 26, marginBottom: 10 }}>{v.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', marginBottom: 6 }}>{v.title}</div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--color-text-faint)', lineHeight: 1.65, margin: 0 }}>{v.desc}</p>
          </div>
        ))}
      </div>

      {/* ── Team ──────────────────────────────────────────────────── */}
      <div className="prose">
        <h2>The Team</h2>
        <p>
          We're a lean, focused team of creators, strategists, editors, and performance marketers — all working under one roof so your brand never falls through the cracks.
        </p>
      </div>
      <div className="team-grid">
        {/* Sawan Manhas card with image */}
        <div className="team-card">
          <div className="team-avatar">
            <img
              src="/sawan.png"
              alt="Sawan Manhas"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            />
          </div>
          <div className="team-name">Sawan Manhas</div>
          <div className="team-role">Founder & CEO</div>
        </div>
        {TEAM.map((m) => (
          <div key={m.name} className="team-card">
            <div className="team-avatar">{m.emoji}</div>
            <div className="team-name">{m.name}</div>
            <div className="team-role">{m.role}</div>
          </div>
        ))}
      </div>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <div className="prose">
        <h2>Work With Us</h2>
        <p>
          Ready to turn your brand into a content machine? Book a free 30-minute strategy call — we'll review your current digital presence and share a custom roadmap before you commit to anything.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href={`mailto:${CONTACT_INFO.email}`} className="contact-link">✉️ Email Us</a>
          <a href={CONTACT_INFO.phoneHref} className="contact-link">📞 Call Us</a>
          <Link to="/" className="contact-link" style={{ textDecoration: 'none' }}>🚀 See Our Services</Link>
        </div>
      </div>

    </PageLayout>
  );
}
