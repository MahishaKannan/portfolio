import React from "react";
import { Sparkles } from "lucide-react";

export default function SectionTitle({ eyebrow, title, accent, intro }) {
  return (
    <div className="section-title">
      <span className="eyebrow" data-reveal><Sparkles size={13} /> {eyebrow}</span>
      <h2 data-reveal>{title} <em>{accent}</em></h2>
      {intro && <p className="section-intro" data-reveal>{intro}</p>}
    </div>
  );
}
