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
        padding: "8px 0",
        margin: "0 8px",
      }}
      aria-label="Spreaditup home"
    >
      <img
        src="/logo.svg"
        alt="Spreaditup Logo"
        style={{
          height: "70px",
          width: "auto",
          objectFit: "contain",
          display: "block",
          filter:
            "drop-shadow(0 0 10px rgba(124, 77, 255, 0.35)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.16))",
        }}
      />
    </Link>
  );
}

function CompanyDropdown({ linkColor }) {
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
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          color: linkColor,
        }}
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
            background: "rgba(10, 6, 24, 0.96)",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 14,
            padding: "8px",
            minWidth: 210,
            boxShadow: "0 10px 28px rgba(0,0,0,.34)",
            zIndex: 100,
            backdropFilter: "blur(16px)",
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
                color: "rgba(255,255,255,.82)",
                textDecoration: "none",
                textTransform: "uppercase",
                letterSpacing: "1px",
                transition: "background .15s,color .15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(99,102,241,.22)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "rgba(255,255,255,.82)";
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

function MobileMenu({ onClose, isHome }) {
  const [companyOpen, setCompanyOpen] = useState(false);

  const go = (link) => {
    scrollToSection(link);
    onClose();
  };

  return (
    <div
      style={{
        background: "rgba(8, 4, 20, 0.96)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,.08)",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {HOME_LINKS.map((link) => (
        <button
          key={link}
          onClick={() => go(link)}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,.88)",
            fontSize: 16,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "-0.5px",
            cursor: "pointer",
            textAlign: "left",
            padding: "11px 0",
            fontFamily: "Inter,sans-serif",
            borderBottom: "1px solid rgba(255,255,255,.08)",
          }}
        >
          {link}
        </button>
      ))}
      <button
        onClick={() => setCompanyOpen((o) => !o)}
        style={{
          background: "none",
          border: "none",
          color: "rgba(255,255,255,.88)",
          fontSize: 16,
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "-0.5px",
          cursor: "pointer",
          textAlign: "left",
          padding: "11px 0",
          fontFamily: "Inter,sans-serif",
          borderBottom: "1px solid rgba(255,255,255,.08)",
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
                color: "rgba(255,255,255,.72)",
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
      <Link
        to="/roi-calculator"
        onClick={onClose}
        style={{
          color: "rgba(255,255,255,.9)",
          fontSize: 13.5,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1px",
          display: "block",
          padding: "11px 0",
          textDecoration: "none",
          borderBottom: "1px solid rgba(255,255,255,.08)",
        }}
      >
        ROI Calculator
      </Link>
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
  const isScrolledNav = scrolled;
  const navLinkColor = "rgba(255,255,255,.9)";

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        transition: "all 0.4s",
        padding: scrolled ? "6px 0" : "12px 0",
        background: isScrolledNav ? "rgba(8, 4, 20, 0.92)" : "transparent",
        backdropFilter: isScrolledNav ? "blur(20px)" : "none",
        borderBottom: isScrolledNav ? "1px solid rgba(255,255,255,.1)" : "none",
        boxShadow: isScrolledNav ? "0 8px 20px rgba(0,0,0,.28)" : "none",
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
                style={{ color: navLinkColor }}
              >
                {link}
              </button>
            ) : (
              <Link
                key={link}
                to="/"
                className="nav-link"
                style={{
                  textDecoration: "none",
                  color: navLinkColor,
                }}
              >
                {link}
              </Link>
            ),
          )}
          <CompanyDropdown linkColor={navLinkColor} />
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
              background: "rgba(255,255,255,.08)",
              border: "1px solid rgba(255,255,255,.14)",
              color: "#fff",
              fontSize: 10.5,
              fontWeight: 700,
              textDecoration: "none",
              transition: "all .2s",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,.14)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,.25)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,.08)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,.14)";
              e.currentTarget.style.color = "#fff";
            }}
          >
            <span>✉️</span>Email Us
          </a>
          <Link
            to="/roi-calculator"
            className="btn btn--outline btn--sm"
            style={{ minWidth: 118, justifyContent: "center" }}
          >
            ROI Tool
          </Link>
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
            color: "#fff",
            fontSize: 26,
            cursor: "pointer",
            lineHeight: 1,
            marginLeft: "auto",
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && <MobileMenu onClose={() => setOpen(false)} isHome={isHome} />}
    </nav>
  );
}
