import { useEffect, useState } from "react";

/**
 * Devuelve true cuando la página pasó cierto umbral vertical.
 * La nav lo usa para volverse sólida al despegarse del hero.
 */
export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
