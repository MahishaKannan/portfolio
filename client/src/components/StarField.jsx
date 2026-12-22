import React, { useMemo } from "react";

// Lightweight CSS twinkling stars behind every section (the hero adds real WebGL stars).
export default function StarField() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        left: `${(i * 37.17) % 100}%`,
        top: `${(i * 61.73) % 100}%`,
        delay: `${(i % 9) * -0.7}s`,
        size: i % 5 === 0 ? 3 : 1.5
      })),
    []
  );
  return (
    <div className="star-field" aria-hidden="true">
      {stars.map((s, i) => (
        <i key={i} style={{ left: s.left, top: s.top, animationDelay: s.delay, "--size": `${s.size}px` }} />
      ))}
    </div>
  );
}
