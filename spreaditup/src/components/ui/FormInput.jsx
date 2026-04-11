import React, { useState } from "react";

export default function FormInput({
  label,
  as = "input",
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  rows = 4,
  children,
}) {
  const [focused, setFocused] = useState(false);

  const baseStyle = {
    width: "100%",
    padding: as === "textarea" ? "13px 16px" : "13px 16px",
    background: focused ? "rgba(99,102,241,.05)" : "var(--color-bg-surface)",
    border: `1.5px solid ${error ? "#ef4444" : focused ? "var(--color-purple)" : "var(--color-border-mid)"}`,
    borderRadius: "var(--radius-sm)",
    color: "var(--color-text)",
    fontSize: 14.5,
    fontFamily: "Inter, sans-serif",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s, background 0.2s",
    boxShadow: focused ? "0 0 0 3px rgba(99,102,241,.1)" : "none",
    resize: as === "textarea" ? "vertical" : undefined,
    cursor: as === "select" ? "pointer" : "text",
  };

  const computedStyle =
    as === "select"
      ? {
          ...baseStyle,
          paddingRight: 38,
          WebkitAppearance: "none",
          MozAppearance: "none",
          appearance: "none",
          backgroundImage:
            "linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%)",
          backgroundPosition:
            "calc(100% - 18px) calc(50% - 3px), calc(100% - 13px) calc(50% - 3px)",
          backgroundSize: "5px 5px, 5px 5px",
          backgroundRepeat: "no-repeat",
        }
      : baseStyle;

  const shared = {
    className: as === "select" ? "form-input form-select" : "form-input",
    style: computedStyle,
    value,
    onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  return (
    <div>
      {label && <label className="form-label">{label}</label>}
      {as === "textarea" && (
        <textarea {...shared} placeholder={placeholder} rows={rows} />
      )}
      {as === "select" && <select {...shared}>{children}</select>}
      {as === "input" && (
        <input {...shared} type={type} placeholder={placeholder} />
      )}
      {error && <div className="form-error">{error}</div>}
    </div>
  );
}
