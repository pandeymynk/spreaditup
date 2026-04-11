import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageLayout from "../components/ui/PageLayout";
import { CONTACT_INFO } from "../data";

const CASE_STUDIES = [
  {
    id: 1,
    tag: "EdTech / Coaching",
    tagColor: "#6366f1",
    tagBg: "rgba(99,102,241,.12)",
    title: "Coaching Institute Grows Enrollments 34% in 90 Days",
    industry: "EdTech · Physical Campus · Jammu",
    challenge:
      "A coaching institute had strong classroom results but near-zero social media presence. No consistent content, no paid ads, and students were finding competitors first on Google.",
    solution: [
      "Full audit of existing social channels and local SEO gaps",
      "Launched Instagram Reels strategy — 4 reels/week featuring student results and faculty",
      'Google Business Profile optimised — ranked in top 3 for "coaching near me" searches',
      "Meta Ads campaign targeting 18–24 yr olds and parents within 15 km radius",
      "Repurposed 3 existing webinar recordings into 30+ short-form clips",
    ],
    results: [
      { val: "34%", label: "Enrollment lift" },
      { val: "₹180", label: "Cost per lead" },
      { val: "12K+", label: "Avg reel views" },
      { val: "Top 3", label: "Local search rank" },
    ],
    timeline: "90 days",
    package: "Growth — ₹55,000/mo",
  },
  {
    id: 2,
    tag: "E-commerce",
    tagColor: "#06b6d4",
    tagBg: "rgba(6,182,212,.12)",
    title: "D2C Brand Triples Instagram Reach in 60 Days",
    industry: "E-commerce · Fashion & Lifestyle · India",
    challenge:
      "A direct-to-consumer fashion brand was posting inconsistently — 2–3 times a week with no strategy. Low engagement, no Reels, and Meta Ads with a high CPL of ₹620.",
    solution: [
      "Rebuilt content calendar with daily posting and 5 Reels/week",
      "Introduced product showcase carousels and behind-the-scenes Stories",
      "Launched retargeting campaigns for abandoned cart and past website visitors",
      "A/B tested 8 different ad creative formats in Month 1",
      "Created UGC-style short clips from existing product photography",
    ],
    results: [
      { val: "3×", label: "Reach increase" },
      { val: "₹210", label: "Cost per purchase" },
      { val: "18%", label: "Engagement rate" },
      { val: "60", label: "Days to results" },
    ],
    timeline: "60 days",
    package: "Growth — ₹55,000/mo",
  },
  {
    id: 3,
    tag: "Healthcare",
    tagColor: "#ec4899",
    tagBg: "rgba(236,72,153,.12)",
    title: "Clinic Builds Trust & Books 50+ Monthly Leads via LinkedIn",
    industry: "Healthcare · Specialist Clinic · India",
    challenge:
      "A specialist clinic had no digital presence outside of a basic website. Referrals were the only source of new patients, and the doctor had valuable expertise that was going unheard.",
    solution: [
      "LinkedIn thought leadership strategy — 4 posts/week educating patients on conditions",
      "Repurposed consultation Q&A sessions into YouTube Shorts and Instagram Reels",
      "Google Ads campaign for high-intent health search queries",
      "Google Business Profile optimised with weekly posts and review responses",
      "Designed patient-facing brochures and clinic standees",
    ],
    results: [
      { val: "50+", label: "Monthly leads" },
      { val: "8K+", label: "LinkedIn followers" },
      { val: "₹240", label: "Cost per lead" },
      { val: "4.9★", label: "Google rating" },
    ],
    timeline: "3 months",
    package: "Standard — ₹55,000/mo",
  },
];

const FILTERS = ["All", "EdTech", "E-commerce", "Healthcare"];

function CaseCard({ study }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="case-card">
      <div className="case-card-header">
        <span
          className="case-tag"
          style={{ background: study.tagBg, color: study.tagColor }}
        >
          {study.tag}
        </span>
        <h2
          style={{
            fontSize: "clamp(17px,2.5vw,22px)",
            fontWeight: 900,
            color: "var(--color-text-strong)",
            letterSpacing: "-0.5px",
            marginBottom: 6,
            lineHeight: 1.25,
          }}
        >
          {study.title}
        </h2>
        <div
          style={{
            fontSize: 11,
            color: "var(--color-text-faint)",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
          }}
        >
          {study.industry}
        </div>
      </div>

      <div className="case-card-body">
        {/* Result pills */}
        <div className="case-results">
          {study.results.map((r) => (
            <div key={r.label} className="case-result-item">
              <div className="case-result-val grad-gold">{r.val}</div>
              <div className="case-result-label">{r.label}</div>
            </div>
          ))}
        </div>

        {/* Toggle details */}
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            marginTop: 20,
            background: "rgba(99,102,241,.08)",
            border: "1px solid rgba(99,102,241,.2)",
            color: "var(--color-purple-dark)",
            padding: "10px 18px",
            borderRadius: "var(--radius-full)",
            fontSize: 12,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            cursor: "pointer",
            fontFamily: "Inter,sans-serif",
            transition: "all .2s",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(99,102,241,.15)";
            e.currentTarget.style.color = "var(--color-purple-dark)";
            e.currentTarget.style.borderColor = "rgba(99,102,241,.35)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(99,102,241,.08)";
            e.currentTarget.style.color = "var(--color-purple-dark)";
            e.currentTarget.style.borderColor = "rgba(99,102,241,.2)";
          }}
        >
          {open ? "▲ Hide Details" : "▼ View Full Story"}
        </button>

        {open && (
          <div className="prose" style={{ marginTop: 28 }}>
            <h3>The Challenge</h3>
            <p>{study.challenge}</p>

            <h3>What We Did</h3>
            <ul>
              {study.solution.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>

            <div
              style={{
                display: "flex",
                gap: 24,
                flexWrap: "wrap",
                marginTop: 20,
              }}
            >
              <div style={{ fontSize: 12 }}>
                <span
                  style={{
                    color: "var(--color-text-faint)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Timeline:{" "}
                </span>
                <span style={{ color: "#fff", fontWeight: 800 }}>
                  {study.timeline}
                </span>
              </div>
              <div style={{ fontSize: 12 }}>
                <span
                  style={{
                    color: "var(--color-text-faint)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Package:{" "}
                </span>
                <span style={{ color: "#fff", fontWeight: 800 }}>
                  {study.package}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.tag.includes(activeFilter));

  return (
    <PageLayout
      tag="Client Results"
      tagColor="var(--color-teal)"
      title="Case Studies"
      subtitle="Real campaigns, real results. See how we've helped brands grow across EdTech, E-commerce, Healthcare, and more."
    >
      {/* ── Intro ─────────────────────────────────────────────────── */}
      <div className="prose" style={{ marginBottom: 36 }}>
        <p>
          Every case study below represents a real client engagement. Numbers
          are actual results tracked through our live analytics dashboard.
          Industry and client details are presented at the category level to
          protect confidentiality.
        </p>
      </div>

      {/* ── Filter tabs ───────────────────────────────────────────── */}
      <div
        style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              padding: "8px 18px",
              borderRadius: "var(--radius-full)",
              fontSize: 11,
              fontWeight: 900,
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              cursor: "pointer",
              fontFamily: "Inter,sans-serif",
              transition: "all .2s",
              background:
                activeFilter === f
                  ? "linear-gradient(135deg,var(--color-purple),var(--color-purple-dark))"
                  : "rgba(99,102,241,.08)",
              color: activeFilter === f ? "#fff" : "var(--color-text-muted)",
              border:
                activeFilter === f ? "none" : "1px solid rgba(99,102,241,.2)",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ── Cases ─────────────────────────────────────────────────── */}
      {filtered.map((study) => (
        <CaseCard key={study.id} study={study} />
      ))}

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <div
        style={{
          marginTop: 56,
          background:
            "linear-gradient(135deg,rgba(99,102,241,.08),rgba(79,70,229,.06))",
          border: "1px solid rgba(99,102,241,.15)",
          borderRadius: "var(--radius-xl)",
          padding: "36px 32px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 900,
            color: "var(--color-gold)",
            letterSpacing: "3px",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Your Brand Next
        </div>
        <h2
          style={{
            fontSize: "clamp(22px,3.5vw,36px)",
            fontWeight: 900,
            color: "var(--color-text-strong)",
            letterSpacing: "-1px",
            marginBottom: 12,
            textTransform: "uppercase",
          }}
        >
          Ready for Results Like These?
        </h2>
        <p
          style={{
            color: "var(--color-text-muted)",
            fontSize: 15,
            marginBottom: 24,
            maxWidth: 440,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Book a free 30-minute strategy call. We'll audit your current presence
          and show you exactly where the growth opportunity is.
        </p>
        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="btn btn--primary"
            style={{ textDecoration: "none" }}
          >
            ✉️ Email Us
          </a>
          <a
            href={CONTACT_INFO.phoneHref}
            className="btn btn--outline"
            style={{ textDecoration: "none" }}
          >
            📞 Call Us
          </a>
        </div>
      </div>
    </PageLayout>
  );
}
