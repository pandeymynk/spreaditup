import React from "react";
import { Link } from "react-router-dom";

export default function ToolPromo() {
  return (
    <section id="roi-promo" className="section section-tool-promo">
      <div className="container">
        <div className="reveal tool-promo-shell">
          <div className="tool-promo-copy">
            <span className="tool-promo-tag">Free Growth Tool</span>
            <h2>
              Marketing ROI Calculator
              <br />
              For Smarter Budget Decisions
            </h2>
            <p>
              Calculate ROMI in seconds, compare channels side-by-side, and
              share board-ready numbers with total clarity.
            </p>
            <div className="tool-promo-bullets">
              <span>USD-first defaults</span>
              <span>Channel mini-bars</span>
              <span>Copy and PDF export</span>
            </div>
            <div className="tool-promo-meta">
              <span>Benchmark guide: 500%+ is strong</span>
              <span>No signup required</span>
            </div>
          </div>

          <div className="tool-promo-side">
            <div className="tool-promo-visual" aria-hidden="true">
              <div className="tool-promo-visual-head">
                <span>Live preview</span>
                <strong>ROI Snapshot</strong>
              </div>
              <div className="tool-promo-visual-row">
                <span>ROI</span>
                <strong>+420%</strong>
              </div>
              <div className="tool-promo-visual-row">
                <span>CPC</span>
                <strong>$41</strong>
              </div>
              <div className="tool-promo-mini-bars">
                <div>
                  <label>Revenue</label>
                  <i style={{ width: "82%" }} />
                </div>
                <div>
                  <label>Cost</label>
                  <i style={{ width: "34%" }} />
                </div>
              </div>
            </div>

            <div className="tool-promo-actions">
              <Link to="/roi-calculator" className="btn btn--primary">
                Open ROI Calculator
              </Link>
              <a href="/#contact" className="btn btn--outline">
                Get Strategy Call
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
