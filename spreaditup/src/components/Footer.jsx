import React from "react";
import { Link } from "react-router-dom";
import { CONTACT_INFO, FOOTER_LINKS } from "../data";
import { useLocation } from "react-router-dom";

function Logo() {
  return (
    <Link
      to="/"
      style={{
        display: "inline-flex",
        alignItems: "center",
        marginBottom: 18,
        textDecoration: "none",
      }}
    >
      <img
        src="/logo.svg"
        alt="Spreaditup Logo"
        style={{
          height: "50px",
          width: "auto",
          display: "block",
          filter:
            "drop-shadow(0 0 10px rgba(124, 77, 255, 0.3)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.14))",
        }}
      />
    </Link>
  );
}

function ContactPill({ icon, label, href, isHome }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "9px 16px",
        borderRadius: "var(--radius-full)",
        background: isHome ? "rgba(255,255,255,.06)" : "rgba(99,102,241,.08)",
        border: isHome
          ? "1px solid rgba(255,255,255,.12)"
          : "1px solid rgba(99,102,241,.2)",
        color: isHome ? "#fff" : "var(--color-purple-dark)",
        fontSize: 12,
        fontWeight: 700,
        textDecoration: "none",
        transition: "all .2s",
        textTransform: "uppercase",
        letterSpacing: "1px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = isHome
          ? "rgba(255,255,255,.12)"
          : "rgba(99,102,241,.15)";
        e.currentTarget.style.borderColor = isHome
          ? "rgba(255,255,255,.22)"
          : "rgba(99,102,241,.35)";
        e.currentTarget.style.color = isHome
          ? "#fff"
          : "var(--color-purple-dark)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = isHome
          ? "rgba(255,255,255,.06)"
          : "rgba(99,102,241,.08)";
        e.currentTarget.style.borderColor = isHome
          ? "rgba(255,255,255,.12)"
          : "rgba(99,102,241,.2)";
        e.currentTarget.style.color = isHome
          ? "#fff"
          : "var(--color-purple-dark)";
      }}
    >
      <span>{icon}</span>
      {label}
    </a>
  );
}

function FooterLinkList({ title, links, isHome }) {
  return (
    <div>
      <h4
        style={{
          fontSize: 9.5,
          fontWeight: 900,
          color: isHome ? "#fff" : "var(--color-text-strong)",
          textTransform: "uppercase",
          letterSpacing: "3px",
          marginBottom: 20,
        }}
      >
        {title}
      </h4>
      <ul style={{ display: "flex", flexDirection: "column", gap: 11 }}>
        {links.map((item) => {
          const label = typeof item === "string" ? item : item.label;
          const toPath = typeof item === "string" ? null : item.path;
          const style = {
            fontSize: 13,
            color: isHome ? "rgba(255,255,255,.62)" : "var(--color-text-faint)",
            fontWeight: 600,
            cursor: "pointer",
            transition: "color .2s",
            textDecoration: "none",
          };
          const hover = (e) =>
            (e.currentTarget.style.color = isHome
              ? "#fff"
              : "var(--color-text)");
          const reset = (e) =>
            (e.currentTarget.style.color = isHome
              ? "rgba(255,255,255,.62)"
              : "var(--color-text-faint)");
          return toPath ? (
            <li key={label}>
              <Link
                to={toPath}
                style={style}
                onMouseEnter={hover}
                onMouseLeave={reset}
              >
                {label}
              </Link>
            </li>
          ) : (
            <li
              key={label}
              style={style}
              onMouseEnter={hover}
              onMouseLeave={reset}
            >
              {label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Footer() {
  useLocation();
  const isHome = true;

  return (
    <footer
      style={{
        background:
          "linear-gradient(180deg, rgba(2,1,3,0.2) 0%, rgba(6, 2, 18, 0.86) 18%, #020103 100%)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        padding: "64px 24px 28px",
        color: "#f8f4ff",
      }}
    >
      <div className="container">
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
        >
          <div>
            <Logo />
            <p
              style={{
                color: isHome
                  ? "rgba(255,255,255,.72)"
                  : "var(--color-text-faint)",
                fontSize: 13.5,
                maxWidth: 290,
                lineHeight: 1.8,
                marginBottom: 22,
              }}
            >
              Full-stack digital marketing agency — social media, performance
              ads, video production, content repurposing, and local SEO. All
              under one retainer.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 9,
                alignItems: "flex-start",
              }}
            >
              <ContactPill
                icon="✉️"
                label="Email Us"
                href={`mailto:${CONTACT_INFO.email}`}
                isHome={true}
              />
              <ContactPill
                icon="📞"
                label="Call Us"
                href={CONTACT_INFO.phoneHref}
                isHome={true}
              />
            </div>
          </div>
          <FooterLinkList
            title="Services"
            links={FOOTER_LINKS.services}
            isHome={true}
          />
          <FooterLinkList
            title="Company"
            links={FOOTER_LINKS.company}
            isHome={true}
          />
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.08)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "rgba(255,255,255,.45)",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            © {new Date().getFullYear()} Spreaditup. All rights reserved.
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "rgba(255,255,255,.45)",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
            }}
          >
            India · Built for scale.
          </div>
        </div>
      </div>
      <style>{`@media(max-width:680px){.footer-grid{grid-template-columns:1fr!important;gap:32px!important;}}`}</style>
    </footer>
  );
}
