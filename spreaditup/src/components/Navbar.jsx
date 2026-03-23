import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CONTACT_INFO } from "../data";
import { useScrolled } from "../hooks/useScrolled";

function scrollToSection(id) {
  const el = document.getElementById(id.toLowerCase().replace(/\s+/g, "-"));
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const HOME_LINKS = [
  "Services",
  "Process",
  "Results",
  "Pricing",
  "Why Us",
  "Contact",
];

const COMPANY_LINKS = [
  { label: "About Us", path: "/about" },
  { label: "Case Studies", path: "/case-studies" },
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms of Service", path: "/terms" },
];

function Logo() {
  return (
    <Link
      to="/"
      style={{
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
      }}
      aria-label="Spreaditup home"
    >
      <img
        src="/spreaditup-logo.svg"
        alt="Spreaditup Logo"
        style={{
          height: "36px",
          width: "auto",
          filter: "drop-shadow(0 0 8px rgba(255, 26, 108, 0.3))",
        }}
      />
    </Link>
  );
}

function CompanyDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        className="nav-link"
        onClick={() => setOpen((o) => !o)}
        style={{ display: "flex", alignItems: "center", gap: 4 }}
        aria-expanded={open}
      >
        Company
        <span
          style={{
            fontSize: 8,
            transition: "transform 0.2s",
            display: "inline-block",
            transform: open ? "rotate(180deg)" : "rotate(0)",
          }}
        >
          ▼
        </span>
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 12px)",
            right: 0,
            background: "#1C1836",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 14,
            padding: "8px",
            minWidth: 210,
            boxShadow: "0 20px 48px rgba(0,0,0,.6)",
            zIndex: 100,
          }}
        >
          {COMPANY_LINKS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "11px 15px",
                borderRadius: 8,
                fontSize: 12.5,
                fontWeight: 700,
                color: "var(--color-text-muted)",
                textDecoration: "none",
                textTransform: "uppercase",
                letterSpacing: "1px",
                transition: "background .15s,color .15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(124,58,237,.2)";
                e.currentTarget.style.color = "var(--color-text)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-text-muted)";
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu({ isHome, onClose }) {
  const [companyOpen, setCompanyOpen] = useState(false);
  const go = (link) => {
    if (isHome) scrollToSection(link);
    onClose();
  };

  return (
    <div
      style={{
        background: "rgba(18,16,42,.98)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,.09)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {HOME_LINKS.map((link) =>
        isHome ? (
          <button
            key={link}
            onClick={() => go(link)}
            style={{
              background: "none",
              border: "none",
              color: "var(--color-text)",
              fontSize: 16,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "-0.5px",
              cursor: "pointer",
              textAlign: "left",
              padding: "11px 0",
              fontFamily: "Outfit,sans-serif",
              borderBottom: "1px solid rgba(255,255,255,.06)",
            }}
          >
            {link}
          </button>
        ) : (
          <Link
            key={link}
            to="/"
            onClick={onClose}
            style={{
              color: "var(--color-text)",
              fontSize: 16,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "-0.5px",
              display: "block",
              padding: "11px 0",
              borderBottom: "1px solid rgba(255,255,255,.06)",
              textDecoration: "none",
            }}
          >
            {link}
          </Link>
        ),
      )}
      <button
        onClick={() => setCompanyOpen((o) => !o)}
        style={{
          background: "none",
          border: "none",
          color: "var(--color-text)",
          fontSize: 16,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "-0.5px",
          cursor: "pointer",
          textAlign: "left",
          padding: "11px 0",
          fontFamily: "Outfit,sans-serif",
          borderBottom: "1px solid rgba(255,255,255,.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        Company
        <span
          style={{
            fontSize: 10,
            transform: companyOpen ? "rotate(180deg)" : "none",
            display: "inline-block",
            transition: "transform .2s",
          }}
        >
          ▼
        </span>
      </button>
      {companyOpen && (
        <div
          style={{
            paddingLeft: 14,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            marginBottom: 4,
          }}
        >
          {COMPANY_LINKS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              style={{
                color: "var(--color-text-muted)",
                fontSize: 13.5,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                display: "block",
                padding: "9px 0",
                textDecoration: "none",
              }}
            >
              → {item.label}
            </Link>
          ))}
        </div>
      )}
      <button
        onClick={() => {
          if (isHome) scrollToSection("Contact");
          onClose();
        }}
        className="btn btn--primary"
        style={{ marginTop: 14, borderRadius: 12, justifyContent: "center" }}
      >
        📞 Book Free Strategy Call
      </button>
    </div>
  );
}

export default function Navbar() {
  const scrolled = useScrolled(36);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        transition: "all 0.4s",
        padding: scrolled ? "10px 0" : "20px 0",
        background: scrolled ? "rgba(18,16,42,.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.08)" : "none",
        boxShadow: scrolled ? "var(--shadow-nav)" : "none",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div style={{ flex: "0 0 auto" }}>
          <Logo />
        </div>
        <div
          className="hide-mobile"
          style={{
            display: "flex",
            gap: 26,
            alignItems: "center",
            justifyContent: "flex-start",
            marginLeft: 24,
          }}
        >
          {HOME_LINKS.map((link) =>
            isHome ? (
              <button
                key={link}
                className="nav-link"
                onClick={() => scrollToSection(link)}
              >
                {link}
              </button>
            ) : (
              <Link
                key={link}
                to="/"
                className="nav-link"
                style={{ textDecoration: "none" }}
              >
                {link}
              </Link>
            ),
          )}
          <CompanyDropdown />
        </div>
        <div
          className="hide-mobile"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            flex: "0 0 auto",
          }}
        >
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              borderRadius: 20,
              background: "rgba(255,255,255,.06)",
              border: "1px solid var(--color-border-mid)",
              color: "var(--color-text-muted)",
              fontSize: 10.5,
              fontWeight: 700,
              textDecoration: "none",
              transition: "all .2s",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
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
            <span>✉️</span>Email Us
          </a>
          <button
            className="btn btn--primary btn--sm"
            onClick={() => (isHome ? scrollToSection("Contact") : null)}
          >
            Free Strategy Call
          </button>
        </div>
        <button
          className="hide-desktop"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          style={{
            background: "none",
            border: "none",
            color: "var(--color-text)",
            fontSize: 26,
            cursor: "pointer",
            lineHeight: 1,
            marginLeft: "auto",
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && <MobileMenu isHome={isHome} onClose={() => setOpen(false)} />}
    </nav>
  );
}
