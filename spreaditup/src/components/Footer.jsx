import React from "react";
import { Link } from "react-router-dom";
import { CONTACT_INFO, FOOTER_LINKS } from "../data";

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
        src="/spreaditup-logo.svg"
        alt="Spreaditup Logo"
        style={{
          height: "42px",
          width: "auto",
          filter: "drop-shadow(0 0 8px rgba(255, 26, 108, 0.3))",
        }}
      />
    </Link>
  );
}

function ContactPill({ icon, label, href }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "9px 16px",
        borderRadius: "var(--radius-full)",
        background: "rgba(255,255,255,.06)",
        border: "1px solid var(--color-border-mid)",
        color: "var(--color-text-muted)",
        fontSize: 12,
        fontWeight: 700,
        textDecoration: "none",
        transition: "all .2s",
        textTransform: "uppercase",
        letterSpacing: "1px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(124,58,237,.2)";
        e.currentTarget.style.borderColor = "rgba(124,58,237,.45)";
        e.currentTarget.style.color = "#fff";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,.06)";
        e.currentTarget.style.borderColor = "var(--color-border-mid)";
        e.currentTarget.style.color = "var(--color-text-muted)";
      }}
    >
      <span>{icon}</span>
      {label}
    </a>
  );
}

function FooterLinkList({ title, links }) {
  return (
    <div>
      <h4
        style={{
          fontSize: 9.5,
          fontWeight: 900,
          color: "#fff",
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
            color: "var(--color-text-faint)",
            fontWeight: 600,
            cursor: "pointer",
            transition: "color .2s",
            textDecoration: "none",
          };
          const hover = (e) =>
            (e.currentTarget.style.color = "var(--color-text)");
          const reset = (e) =>
            (e.currentTarget.style.color = "var(--color-text-faint)");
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
  return (
    <footer
      style={{
        background: "#0C0A20",
        borderTop: "1px solid rgba(255,255,255,.07)",
        padding: "64px 24px 28px",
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
                color: "var(--color-text-faint)",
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
              />
              <ContactPill
                icon="📞"
                label="Call Us"
                href={CONTACT_INFO.phoneHref}
              />
            </div>
          </div>
          <FooterLinkList title="Services" links={FOOTER_LINKS.services} />
          <FooterLinkList title="Company" links={FOOTER_LINKS.company} />
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.07)",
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
              color: "var(--color-text-dim)",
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
              color: "var(--color-text-dim)",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
            }}
          >
            Jammu, India · Built for scale.
          </div>
        </div>
      </div>
      <style>{`@media(max-width:680px){.footer-grid{grid-template-columns:1fr!important;gap:32px!important;}}`}</style>
    </footer>
  );
}
