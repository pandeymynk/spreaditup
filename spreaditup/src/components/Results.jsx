import React from "react";
import { RESULTS_STATS } from "../data";
import SectionHeader from "./ui/SectionHeader";

function StatCard({ value, label, sub, delayClass }) {
  return (
    <div className={`reveal result-card ${delayClass}`}>
      <div className="result-card-value grad-gold">{value}</div>
      <div className="result-card-copy">
        <div className="result-card-label">{label}</div>
        <div className="result-card-sub">{sub}</div>
      </div>
    </div>
  );
}

const DELAY_CLASSES = [
  "reveal-delay-1",
  "reveal-delay-2",
  "reveal-delay-3",
  "reveal-delay-4",
];

export default function Results() {
  return (
    <section id="results" className="section section-results">
      <div className="container results-shell">
        <SectionHeader
          tag="Proven Results"
          tagColor="var(--color-gold)"
          title={
            <>
              The Impact
              <br />
              We've Created
            </>
          }
          subtitle="No vanity metrics. Every number tied directly to growth, leads, and real business outcomes."
          subtitleStyle={{ color: "var(--color-text-muted)" }}
          align="center"
        />

        <div className="results-grid">
          {RESULTS_STATS.map((stat, i) => (
            <StatCard
              key={stat.label}
              {...stat}
              delayClass={DELAY_CLASSES[i] || ""}
            />
          ))}
        </div>

        <div className="reveal dashboard-panel dashboard-panel--results">
          <span className="dashboard-panel-icon">📊</span>
          <div className="dashboard-panel-copy">
            <div className="dashboard-panel-title">
              Live Shared Dashboard — Always On
            </div>
            <p className="dashboard-panel-text">
              Follower growth, engagement rate, reel views, leads generated,
              CPL, ROAS, and local search rankings — all updated in real time.
              You own the data, always.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
