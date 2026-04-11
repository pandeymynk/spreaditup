import React from "react";

export default function SectionHeader({
  tag,
  tagColor = "var(--color-purple-light)",
  title,
  subtitle,
  subtitleStyle = {},
  align = "center",
}) {
  return (
    <div
      className="reveal section-header"
      style={{ textAlign: align, marginBottom: 56 }}
    >
      {tag && (
        <span className="section-tag" style={{ color: tagColor }}>
          {tag}
        </span>
      )}
      <h2
        className="section-title"
        style={{
          maxWidth: align === "center" ? "100%" : "860px",
          margin: align === "center" ? "0 auto" : "0",
          width: "100%",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="section-subtitle"
          style={{
            margin: align === "center" ? "0 auto" : "0",
            width: "100%",
            ...subtitleStyle,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
