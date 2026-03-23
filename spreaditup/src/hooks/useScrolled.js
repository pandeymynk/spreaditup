import { useState, useEffect } from 'react';

/**
 * Returns true once the window has been scrolled past `threshold` pixels.
 */
export function useScrolled(threshold = 36) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrolled;
}
