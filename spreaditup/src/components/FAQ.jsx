import React, { useState } from "react";
import { FAQ_ITEMS } from "../data";
import SectionHeader from "./ui/SectionHeader";

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div
      className="faq-item card"
      style={{
        border: isOpen
          ? "1px solid rgba(99,102,241,.3)"
          : "1px solid var(--color-border)",
      }}
    >
      <button className="faq-trigger" onClick={onToggle} aria-expanded={isOpen}>
        <span className={`faq-trigger-text ${isOpen ? "open" : ""}`}>
          {question}
        </span>
        <span className={`faq-trigger-icon ${isOpen ? "open" : ""}`}>+</span>
      </button>
      {isOpen && <div className="faq-body">{answer}</div>}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <SectionHeader
          tag="FAQ"
          tagColor="var(--color-teal)"
          title={
            <>
              Got Questions?
              <br />
              We've Got Answers.
            </>
          }
          align="center"
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem
              key={i}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
