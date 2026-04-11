import React from "react";
import { Link } from "react-router-dom";
import { HERO_STATS } from "../data";

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "120px 24px 90px",
        background:
          "radial-gradient(circle at center, rgba(123, 14, 255, 0.28) 0%, rgba(48, 0, 86, 0.24) 22%, rgba(7, 2, 18, 0.94) 52%, #020103 100%)",
        color: "#fff",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,.9) 0.9px, transparent 0.9px)",
          backgroundSize: "36px 36px",
          opacity: 0.24,
          pointerEvents: "none",
        }}
      />
      {/* Full logo with website background */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
          opacity: 0.3,
          zIndex: 0,
        }}
        viewBox="0 0 680 690"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5B21B6" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#2D1B69" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0a0a1a" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <pattern
            id="dots"
            x="0"
            y="0"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="15" cy="15" r="0.7" fill="white" opacity="0.07" />
          </pattern>
        </defs>

        {/* Dark space background */}
        <rect width="680" height="690" fill="#090918" />
        <rect width="680" height="690" fill="url(#bgGlow)" />

        {/* Stars scattered - sample stars */}
        <circle cx="45" cy="30" r="1" opacity="0.5" fill="white" />
        <circle cx="120" cy="80" r="1.2" opacity="0.4" fill="white" />
        <circle cx="200" cy="25" r="0.8" opacity="0.6" fill="white" />
        <circle cx="300" cy="55" r="1" opacity="0.5" fill="white" />
        <circle cx="400" cy="15" r="1.2" opacity="0.3" fill="white" />
        <circle cx="500" cy="70" r="0.8" opacity="0.6" fill="white" />
        <circle cx="590" cy="35" r="1" opacity="0.4" fill="white" />
        <circle cx="640" cy="90" r="1.2" opacity="0.5" fill="white" />
        <circle cx="660" cy="180" r="0.8" opacity="0.3" fill="white" />
        <circle cx="25" cy="200" r="1" opacity="0.5" fill="white" />

        {/* Dot grid pattern */}
        <rect width="680" height="690" fill="url(#dots)" />

        {/* Diamond logo with gradient */}
        <path
          d="M340,178 L502,340 L340,502 L178,340 Z"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="22"
          strokeLinejoin="round"
        />
        <path
          d="M340,220 L460,340 L340,460 L220,340 Z"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          opacity="0.5"
        />

        {/* Center circle */}
        <circle
          cx="340"
          cy="340"
          r="52"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="22"
        />
        <circle
          cx="340"
          cy="340"
          r="28"
          fill="none"
          stroke="url(#logoGrad)"
          strokeWidth="1.5"
          opacity="0.5"
        />
      </svg>
      <div
        style={{
          maxWidth: 920,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
          width: "100%",
        }}
      >
        {/* Tagline */}
        <div
          style={{
            fontSize: "clamp(10px, 1.6vw, 12px)",
            color: "rgba(255,255,255,.72)",
            fontWeight: 600,
            letterSpacing: "2.2px",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          Performance Marketing For Measurable Growth
        </div>

        {/* Main Headline */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 5.8vw, 66px)",
            fontWeight: 600,
            letterSpacing: "-0.25px",
            lineHeight: 1.08,
            textTransform: "uppercase",
            color: "#f8f4ff",
            marginBottom: 24,
            maxWidth: 980,
            margin: "0 auto 24px",
            textShadow: "0 0 30px rgba(198, 69, 255, 0.14)",
          }}
        >
          Full Stack Digital
          <br />
          Marketing
          <br />
          Designed To Grow Your
          <br />
          Brand
        </h1>

        {/* Social Proof */}
        <p
          style={{
            fontSize: "clamp(15px, 2vw, 18px)",
            color: "rgba(255,255,255,.88)",
            margin: "0 auto 36px",
            lineHeight: 1.6,
            maxWidth: 680,
            fontWeight: 400,
          }}
        >
          Growth-focused marketing for brands that want more. Trusted by 4,500+
          brands with an average 80% campaign success rate.*
        </p>

        <div
          style={{
            marginBottom: 24,
            display: "flex",
            justifyContent: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          {/* CTA Button */}
          <button
            className="btn btn--primary"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            style={{
              background:
                "linear-gradient(90deg, #35b7ff 0%, #8e35ff 52%, #ff6ca8 100%)",
              color: "#fff",
              boxShadow: "0 14px 34px rgba(82, 106, 255, 0.35)",
              borderRadius: 999,
              paddingLeft: 22,
              paddingRight: 22,
              paddingTop: 14,
              paddingBottom: 14,
              fontSize: 12,
              letterSpacing: "1.2px",
            }}
          >
            START GROWING →
          </button>

          <Link
            to="/roi-calculator"
            className="btn btn--outline"
            style={{ borderRadius: 999, padding: "14px 22px", fontSize: 12 }}
          >
            TRY ROI CALCULATOR
          </Link>
        </div>

        {/* Secondary text */}
        <p
          style={{
            fontSize: 11.5,
            color: "rgba(255,255,255,.62)",
            fontWeight: 500,
            lineHeight: 1.5,
            maxWidth: 560,
            margin: "0 auto",
            letterSpacing: "0.1px",
          }}
        >
          *Results vary by industry, offer, and budget. Every campaign is
          tracked with transparent reporting.
          <br />
          <strong>Clear scope. No hidden fees. Data-backed decisions.</strong>
        </p>
      </div>
    </section>
  );
}
