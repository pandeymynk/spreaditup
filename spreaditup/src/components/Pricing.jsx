import React from "react";
import { PRICING_PLANS, PRICING_NOTES } from "../data";
import { useCurrency, convertPrice } from "../hooks/useCurrency";
import SectionHeader from "./ui/SectionHeader";

function PricingCard({
  tier,
  priceDisplay,
  per,
  isPopular,
  accentColor,
  tagline,
  features,
  delayClass,
}) {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div
      className={`reveal pricing-wrap pricing-card ${delayClass}`}
      style={{
        borderRadius: "16px",
        padding: "24px 20px",
        position: "relative",
        background: "var(--color-bg-card)",
        border: `1px solid ${isPopular ? "rgba(139,92,246,.45)" : "rgba(255,255,255,.12)"}`,
        transform: "none",
        boxShadow: isPopular
          ? "0 8px 28px rgba(94,67,255,.22)"
          : "0 6px 16px rgba(0,0,0,.18)",
      }}
    >
      {isPopular && (
        <div
          className="pricing-popular-badge"
          style={{ top: 14, left: "auto", right: 14, transform: "none" }}
        >
          MOST POPULAR
        </div>
      )}

      <div
        style={{
          fontSize: 10,
          fontWeight: 900,
          color: isPopular ? "#c4b5fd" : "rgba(255,255,255,.65)",
          textTransform: "uppercase",
          letterSpacing: "1.8px",
          marginBottom: 12,
          textAlign: "left",
        }}
      >
        {tier}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 4,
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontSize: "clamp(30px,3.6vw,42px)",
            fontWeight: 800,
            color: "#fff",
            letterSpacing: "-0.8px",
            lineHeight: 1,
          }}
        >
          {priceDisplay}
        </span>
        <span
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,.58)",
            marginBottom: 4,
          }}
        >
          {per}
        </span>
      </div>

      <div
        style={{
          fontSize: 12,
          color: isPopular ? "rgba(251,191,36,.95)" : "rgba(255,255,255,.7)",
          fontWeight: 600,
          marginBottom: 18,
          lineHeight: 1.45,
        }}
      >
        {tagline}
      </div>

      <div
        style={{
          height: 1,
          background: isPopular
            ? "rgba(139,92,246,.35)"
            : "rgba(255,255,255,.1)",
          marginBottom: 18,
        }}
      />

      <ul
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 9,
          marginBottom: 20,
        }}
      >
        {features.map((f) => (
          <li
            key={f}
            style={{
              display: "flex",
              gap: 8,
              alignItems: "flex-start",
              fontSize: 12.5,
              color: "rgba(255,255,255,.78)",
              lineHeight: 1.5,
            }}
          >
            <span
              style={{
                color: isPopular ? "#fbbf24" : "#8b5cf6",
                fontWeight: 800,
                flexShrink: 0,
                marginTop: 0,
              }}
            >
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={scrollToContact}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: 10,
          fontSize: 11,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "1.2px",
          cursor: "pointer",
          transition: "all .2s",
          fontFamily: "Inter,sans-serif",
          background: isPopular
            ? "linear-gradient(90deg,#35b7ff 0%,#8e35ff 52%,#ff6ca8 100%)"
            : "rgba(255,255,255,.06)",
          color: "#fff",
          border: isPopular ? "none" : `1px solid rgba(255,255,255,.14)`,
        }}
        onMouseEnter={(e) => {
          if (!isPopular) {
            e.currentTarget.style.background = "rgba(255,255,255,.11)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,.26)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isPopular) {
            e.currentTarget.style.background = "rgba(255,255,255,.06)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,.14)";
          }
        }}
      >
        {isPopular ? "Get Started — Growth ↗" : `Choose ${tier}`}
      </button>
    </div>
  );
}

function NoteCard({ icon, label, description }) {
  return (
    <div
      className="pricing-note"
      style={{
        background: "rgba(255,255,255,.04)",
        border: "1px solid rgba(255,255,255,.1)",
        borderRadius: 14,
        padding: "24px 20px",
        display: "flex",
        gap: 14,
      }}
    >
      <span style={{ fontSize: 20, flexShrink: 0, marginTop: 2 }}>{icon}</span>
      <div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 800,
            color: "#fff",
            marginBottom: 6,
            letterSpacing: "0.5px",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,.74)",
            lineHeight: 1.58,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
}

const DELAY_CLASSES = ["reveal-delay-1", "reveal-delay-2", "reveal-delay-3"];

export default function Pricing() {
  const currency = useCurrency();

  return (
    <section id="pricing" className="section section-pricing">
      <div className="container">
        <div className="pricing-shell">
          <SectionHeader
            tag="Investment & Packages"
            tagColor="var(--color-gold-light)"
            title={
              <>
                What's Your
                <br />
                Investment?
              </>
            }
            subtitle="All packages include a shared live analytics dashboard, bi-weekly strategy calls, and weekly progress updates. Ad spend is billed directly to you by Meta/Google."
            align="center"
          />
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan, i) => {
              const converted = convertPrice(plan.priceINR, currency);
              return (
                <PricingCard
                  key={plan.tier}
                  {...plan}
                  priceDisplay={converted.display}
                  delayClass={DELAY_CLASSES[i] || ""}
                />
              );
            })}
          </div>
          <div className="reveal pricing-notes">
            {PRICING_NOTES.map((note) => (
              <NoteCard key={note.label} {...note} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
