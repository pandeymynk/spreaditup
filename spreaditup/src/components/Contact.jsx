import React from "react";
import { CONTACT_INFO } from "../data";
import { useFormState } from "../hooks/useFormState";
import FormInput from "./ui/FormInput";

function ContactCard({ icon, label, sublabel, href }) {
  return (
    <a
      href={href}
      className="contact-card"
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border)",
        borderRadius: 16,
        padding: "20px 22px",
        display: "flex",
        gap: 14,
        alignItems: "center",
        textDecoration: "none",
        transition: "all .2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(245,158,11,.3)";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.background = "var(--color-bg-card-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--color-border)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.background = "var(--color-bg-card)";
      }}
    >
      <span style={{ fontSize: 24 }}>{icon}</span>
      <div>
        <div
          style={{
            fontSize: 9,
            fontWeight: 900,
            color: "var(--color-text-faint)",
            textTransform: "uppercase",
            letterSpacing: "2px",
            marginBottom: 3,
          }}
        >
          {label}
        </div>
        <div
          style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text)" }}
        >
          {sublabel}
        </div>
      </div>
    </a>
  );
}

function SuccessMessage({ onReset }) {
  return (
    <div style={{ textAlign: "center", padding: "48px 0" }}>
      <div className="anim-float" style={{ fontSize: 60, marginBottom: 20 }}>
        🚀
      </div>
      <h3
        style={{
          fontSize: 22,
          fontWeight: 900,
          color: "var(--color-text-strong)",
          marginBottom: 10,
        }}
      >
        We'll Be In Touch!
      </h3>
      <p
        style={{
          color: "var(--color-text-muted)",
          marginBottom: 28,
          fontSize: 15,
          lineHeight: 1.7,
          maxWidth: 360,
          margin: "0 auto 28px",
        }}
      >
        Thanks for reaching out. Expect a response within 24 hours with your
        custom growth roadmap.
      </p>
      <button
        onClick={onReset}
        className="btn btn--primary btn--sm"
        style={{ borderRadius: "var(--radius-full)" }}
      >
        Send Another Message
      </button>
    </div>
  );
}

function ContactForm() {
  const { form, errors, sent, setField, submit, reset } = useFormState();
  if (sent) return <SuccessMessage onReset={reset} />;

  return (
    <form onSubmit={submit} noValidate>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 14,
          marginBottom: 14,
        }}
      >
        <FormInput
          label="Your Name *"
          placeholder="John Smith"
          value={form.name}
          error={errors.name}
          onChange={(e) => setField("name", e.target.value)}
        />
        <FormInput
          label="Email Address *"
          type="email"
          placeholder="you@brand.com"
          value={form.email}
          error={errors.email}
          onChange={(e) => setField("email", e.target.value)}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 14,
          marginBottom: 14,
        }}
      >
        <FormInput
          label="Phone / WhatsApp"
          placeholder="6006296496"
          value={form.phone}
          onChange={(e) => setField("phone", e.target.value)}
        />
        <FormInput
          label="Brand / Company Name"
          placeholder="Your Brand"
          value={form.company}
          onChange={(e) => setField("company", e.target.value)}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 14,
          marginBottom: 14,
        }}
      >
        <FormInput
          label="Industry"
          as="select"
          value={form.industry}
          onChange={(e) => setField("industry", e.target.value)}
        >
          <option value="">Select your industry...</option>
          <option>EdTech / Coaching Institute</option>
          <option>E-commerce</option>
          <option>Healthcare / Clinic</option>
          <option>Real Estate</option>
          <option>SaaS / Tech</option>
          <option>Restaurant / F&amp;B</option>
          <option>Fashion / Lifestyle</option>
          <option>Other</option>
        </FormInput>
        <FormInput
          label="Interested Package"
          as="select"
          value={form.pkg}
          onChange={(e) => setField("pkg", e.target.value)}
        >
          <option value="">Select a package...</option>
          <option>Starter — ₹25,000/mo</option>
          <option>Growth — ₹55,000/mo ⭐</option>
          <option>Elite — ₹90,000/mo</option>
          <option>Custom / Let's discuss</option>
        </FormInput>
      </div>
      <div style={{ marginBottom: 24 }}>
        <FormInput
          label="Tell Us About Your Goals *"
          as="textarea"
          placeholder="Current challenges, growth targets, what you've tried before..."
          value={form.message}
          error={errors.message}
          onChange={(e) => setField("message", e.target.value)}
          rows={6}
          style={{ minHeight: 160 }}
        />
      </div>
      <button
        type="submit"
        className="btn btn--primary"
        style={{ width: "100%", borderRadius: 12, justifyContent: "center" }}
      >
        📞 Submit &amp; Book Free Strategy Call →
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="section"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        className="container"
        style={{ maxWidth: 860, position: "relative", zIndex: 2 }}
      >
        <div className="reveal text-center" style={{ marginBottom: 52 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 18px",
              borderRadius: "var(--radius-full)",
              background: "rgba(245,158,11,.12)",
              border: "1px solid rgba(245,158,11,.25)",
              color: "var(--color-gold)",
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            READY TO GROW?
          </div>
          <h2 className="section-title">
            START YOUR JOURNEY
            <br />
            <span
              style={{ color: "var(--color-text-muted)", fontSize: ".7em" }}
            >
              TO SUCCESS
            </span>
          </h2>
          <p
            className="section-subtitle"
            style={{ margin: "0 auto", color: "var(--color-text-muted)" }}
          >
            Tell us about your brand and goals. We'll review your current
            presence, identify quick wins, and share a custom roadmap —{" "}
            <strong style={{ color: "var(--color-text)" }}>
              no commitment required.
            </strong>
          </p>
        </div>

        {/* Contact cards — label only */}
        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: 14,
            marginBottom: 36,
          }}
        >
          <ContactCard
            icon="✉️"
            label="Email Us"
            sublabel="Click to send us an email"
            href={`mailto:${CONTACT_INFO.email}`}
          />
          <ContactCard
            icon="📱"
            label="WhatsApp / Call"
            sublabel="Click to call or message us"
            href={CONTACT_INFO.phoneHref}
          />
        </div>

        {/* Form */}
        <div className="reveal card contact-panel" style={{ padding: "40px" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
