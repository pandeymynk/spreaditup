import React from 'react';
import { TICKER_ITEMS } from '../data';

export default function Ticker() {
  // Duplicate items so the seamless loop always has content visible
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="ticker-wrapper" aria-hidden="true">
      <div className="ticker-inner">
        {items.map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </div>
    </div>
  );
}
