import React from "react";
import { PROCESS_STEPS } from "../data";
import SectionHeader from "./ui/SectionHeader";

function ProcessStep({ number, icon, title, description, delayClass }) {
  return (
    <div
      className={`reveal card ${delayClass}`}
      style={{
        padding: "40px 24px 28px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: "rgba(255,255,255,.08)",
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
            marginBottom: 6,
            letterSpacing: "-2px",
          }}
        >
          {number}
        </div>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "rgba(255,255,255,.06)",
            border: "1px solid rgba(255,255,255,.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            position: "relative",
            zIndex: 2,
            boxShadow: "none",
          }}
        >
          {icon}
        </div>
      </div>
      <h3
        style={{
          fontSize: 16,
          fontWeight: 800,
          color: "var(--color-text-strong)",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          marginBottom: 12,
          margin: "0 0 12px 0",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 13.5,
          color: "var(--color-text-muted)",
          lineHeight: 1.68,
          margin: 0,
        }}
      >
        {description}
      </p>
    </div>
  );
}

const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHeader
          tag="How It Works"
          tagColor="var(--color-teal)"
          title={
            <>
              A Glimpse Into
              <br />
              Your Journey
            </>
          }
          subtitle="A proven system that goes from zero to results in 30 days — built for speed without sacrificing quality."
          align="center"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
            position: "relative",
          }}
        >
          <div
            className="hide-mobile"
            style={{
              position: "absolute",
              top: 48,
              left: "12.5%",
              right: "12.5%",
              height: 2,
              background:
                "linear-gradient(90deg,rgba(99,102,241,.25),rgba(245,158,11,.25))",
              zIndex: 0,
            }}
          />
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStep
              key={step.number}
              {...step}
              delayClass={DELAY_CLASSES[i] || ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
