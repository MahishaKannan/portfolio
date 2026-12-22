import React, { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";

// Intro screen: counter 0→100, then the curtain lifts.
export default function Loader({ onDone }) {
  const ref = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      document.documentElement.classList.add("is-loading");
      const finish = () => {
        document.documentElement.classList.remove("is-loading");
        setGone(true);
        onDone?.();
      };
      if (prefersReducedMotion()) return finish();

      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(counter, {
        v: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: () => {
          const el = ref.current?.querySelector(".loader-count");
          if (el) el.textContent = String(Math.round(counter.v)).padStart(3, "0");
        }
      })
        .to(".loader-bar i", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
        .to(".loader-word span", { yPercent: -110, stagger: 0.04, duration: 0.6, ease: "power3.in" }, "-=0.2")
        .to(ref.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.2");
    },
    { scope: ref }
  );

  if (gone) return null;
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="loader-word">
        {"Mahisha".split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <div className="loader-bar"><i /></div>
      <div className="loader-count">000</div>
    </div>
  );
}
