import React, { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

// Counts up from 0 when scrolled into view.
export default function Counter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const fmt = (v) => v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useGSAP(() => {
    const el = ref.current;
    if (prefersReducedMotion()) return;
    const o = { v: 0 };
    el.textContent = fmt(0);
    gsap.to(o, {
      v: value,
      duration: 2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => (el.textContent = fmt(o.v))
    });
  }, [value]);

  return (
    <strong>
      <span ref={ref}>{fmt(value)}</span>
      {suffix && <span className="suf">{suffix}</span>}
    </strong>
  );
}
