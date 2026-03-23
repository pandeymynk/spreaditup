import React, { useState } from 'react';

export default function FormInput({ label, as = 'input', type = 'text', placeholder, value, onChange, error, rows = 4, children }) {
  const [focused, setFocused] = useState(false);

  const baseStyle = {
    width: '100%',
    padding: as === 'textarea' ? '13px 16px' : '13px 16px',
    background: focused ? '#261F50' : 'var(--color-bg-surface)',
    border: `1.5px solid ${error ? '#f87171' : focused ? 'var(--color-purple)' : 'var(--color-border-mid)'}`,
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-text)',
    fontSize: 14.5,
    fontFamily: 'Outfit, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s, background 0.2s',
    boxShadow: focused ? '0 0 0 3px rgba(124,58,237,.2)' : 'none',
    resize: as === 'textarea' ? 'vertical' : undefined,
    cursor: as === 'select' ? 'pointer' : 'text',
  };

  const shared = { style: baseStyle, value, onChange, onFocus: () => setFocused(true), onBlur: () => setFocused(false) };

  return (
    <div>
      {label && <label className="form-label">{label}</label>}
      {as === 'textarea' && <textarea {...shared} placeholder={placeholder} rows={rows} />}
      {as === 'select'   && <select   {...shared}>{children}</select>}
      {as === 'input'    && <input    {...shared} type={type} placeholder={placeholder} />}
      {error && <div className="form-error">{error}</div>}
    </div>
  );
}
