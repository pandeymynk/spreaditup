import React from "react";
import { SERVICES } from "../data";
import SectionHeader from "./ui/SectionHeader";

function ServiceCard({ emoji, accent, title, description, tags, delayClass }) {
  return (
    <div
      className={`reveal card card--hoverable service-card ${delayClass}`}
      style={{ "--service-accent": accent }}
    >
      <div className="service-card-icon">{emoji}</div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-description">{description}</p>
      <div className="service-tags">
        {tags.map((tag) => (
          <span key={tag} className="service-tag">
            {tag}
          </span>
        ))}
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

export default function Services() {
  return (
    <section
      id="services"
      className="section section-services"
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Decorative dark background with starfield and purple gradient */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at center, rgba(123, 14, 255, 0.15) 0%, rgba(7, 2, 18, 0.8) 50%, #020103 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {/* Dot grid pattern like website */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.8) 0.8px, transparent 0.8px)",
            backgroundSize: "34px 34px",
            opacity: 0.08,
          }}
        />
      </div>

      {/* Diamond logo background - subtle */}
      <svg
        style={{
          position: "absolute",
          bottom: "-200px",
          right: "-150px",
          width: "600px",
          height: "600px",
          opacity: 0.08,
          zIndex: 0,
        }}
        viewBox="0 0 680 690"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGradBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        {/* Diamond shape */}
        <path
          d="M340,178 L502,340 L340,502 L178,340 Z"
          fill="none"
          stroke="url(#logoGradBg)"
          strokeWidth="22"
          strokeLinejoin="round"
        />
        {/* Center circle */}
        <circle
          cx="340"
          cy="340"
          r="52"
          fill="none"
          stroke="url(#logoGradBg)"
          strokeWidth="22"
        />
      </svg>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <SectionHeader
          tag="Core Capabilities"
          title={
            <>
              Everything Your Brand Needs
              <br />
              Under One Roof
            </>
          }
          subtitle="From content creation to paid ads, graphic design to local SEO — one team handles it all so you never juggle vendors again."
          align="center"
        />
        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.title}
              {...service}
              delayClass={DELAY_CLASSES[i] || ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
