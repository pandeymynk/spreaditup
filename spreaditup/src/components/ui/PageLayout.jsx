import React from "react";
import { Link } from "react-router-dom";

export default function PageLayout({
  tag,
  tagColor = "var(--color-purple-light)",
  title,
  subtitle,
  children,
}) {
  return (
    <div
      className="page-shell"
      style={{
        paddingTop: 88,
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, rgba(123, 14, 255, 0.18) 0%, rgba(7, 2, 18, 0.95) 42%, #020103 100%)",
      }}
    >
      {/* ── Banner ─────────────────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "68px 24px 60px",
          background:
            "radial-gradient(circle at top, rgba(123, 14, 255, 0.22) 0%, rgba(7, 2, 18, 0.96) 52%, #020103 100%)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.85) 0.8px, transparent 0.8px)",
            backgroundSize: "34px 34px",
            opacity: 0.16,
            pointerEvents: "none",
          }}
        />
        <div
          className="orb"
          style={{
            width: 400,
            height: 400,
            background: "rgba(168,85,247,.16)",
            top: -80,
            left: -60,
          }}
        />
        <div
          className="orb"
          style={{
            width: 300,
            height: 300,
            background: "rgba(255,106,168,.08)",
            top: 0,
            right: -40,
          }}
        />
        <div style={{ position: "relative", zIndex: 2 }}>
          {/* Breadcrumb */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              alignItems: "center",
              marginBottom: 18,
              fontSize: 10.5,
              color: "rgba(255,255,255,.58)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1.5px",
            }}
          >
            <Link
              to="/"
              style={{
                color: "rgba(255,255,255,.88)",
                textDecoration: "none",
                transition: "color .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.88)")
              }
            >
              Home
            </Link>
            <span style={{ color: "rgba(255,255,255,.32)" }}>›</span>
            <span>{title}</span>
          </div>
          {tag && (
            <div
              style={{
                fontSize: 9,
                fontWeight: 900,
                color: tagColor,
                letterSpacing: "2.2px",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              {tag}
            </div>
          )}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(30px,4.2vw,54px)",
              fontWeight: 600,
              color: "#f8f4ff",
              letterSpacing: "-0.2px",
              textTransform: "uppercase",
              lineHeight: 1.08,
              marginBottom: subtitle ? 12 : 0,
              textShadow: "0 0 24px rgba(123, 14, 255, 0.12)",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: 15,
                color: "rgba(255,255,255,.74)",
                maxWidth: 560,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {/* ── Body ──────────────────────────────────────────────────── */}
      <div
        className="container"
        style={{
          maxWidth: 860,
          padding: "52px 24px 84px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {children}
      </div>
    </div>
  );
}
