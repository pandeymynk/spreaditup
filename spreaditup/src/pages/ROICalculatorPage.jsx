import React from "react";
import { Link } from "react-router-dom";
import MarketingROICalculator from "../components/MarketingROICalculator";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ROICalculatorPage() {
  useScrollReveal();

  return (
    <main className="home-page roi-page" style={{ paddingTop: 88 }}>
      <section className="roi-page-hero">
        <div className="container roi-page-hero-inner">
          <Link to="/" className="btn btn--outline btn--sm">
            Back to Home
          </Link>
          <h1>Marketing ROI Calculator</h1>
          <p>
            Quantify campaign ROI instantly, compare channels, and export a
            shareable performance report for stakeholders.
          </p>
          <div className="roi-page-pills">
            <span>USD-first defaults</span>
            <span>Multi-channel comparison</span>
            <span>Copy + PDF export</span>
          </div>
        </div>
      </section>

      <MarketingROICalculator />
    </main>
  );
}
