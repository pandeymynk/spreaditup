import React from "react";
import { WHY_US_ITEMS } from "../data";
import SectionHeader from "./ui/SectionHeader";

function WhyCard({ icon, accent, title, description, delayClass }) {
  return (
    <div
      className={`reveal card card--hoverable card--gold-hover ${delayClass}`}
      style={{
        padding: "22px 18px",
        display: "flex",
        gap: 12,
        border: `1px solid ${accent}33`,
      }}
    >
      <div>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: "var(--color-text-strong)",
            marginBottom: 6,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 12.5,
            color: "var(--color-text-muted)",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
  "reveal-delay-5",
  "reveal-delay-6",
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <SectionHeader
          tag="Why Spreaditup"
          tagColor="var(--color-purple-light)"
          title={
            <>
              Yes, But Why
              <br />
              Should I Choose You?
            </>
          }
          subtitle="Not another generic agency. We're specialists built for brands that want real, measurable growth — fast."
          align="center"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: 16,
          }}
        >
          {WHY_US_ITEMS.map((item, i) => (
            <WhyCard
              key={item.title}
              {...item}
              delayClass={DELAY_CLASSES[i] || ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
