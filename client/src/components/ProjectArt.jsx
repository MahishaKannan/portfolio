import React from "react";

// Illustrated cover art for each project (pure CSS/SVG, no image files needed).
export default function ProjectArt({ kind }) {
  if (kind === "resume")
    return (
      <div className="project-art art-resume">
        <div className="doc">
          <i className="w60 pink" /><i className="w90" /><i className="w75" /><i className="w40 plum" /><i className="w90" /><i className="w60" />
        </div>
        <div className="ats-ring"><b>ATS</b><small>score</small></div>
        <div className="ai-chip">✦ Gemini AI</div>
        <span className="art-star">✦</span>
      </div>
    );
  if (kind === "safety")
    return (
      <div className="project-art art-safety">
        <div className="pulse p1" /><div className="pulse p2" />
        <div className="shield-shape">SOS</div>
        <span className="art-caption">SAFETY · SUPPORT · ACTION</span>
        <span className="art-star">✧</span>
      </div>
    );
  return (
    <div className="project-art art-food">
      <div className="phone">
        <div className="hero-dish" />
        <i className="w60" /><i className="w90" />
        <div className="cta">Add to cart</div>
      </div>
      <span className="art-star">✦</span>
    </div>
  );
}
