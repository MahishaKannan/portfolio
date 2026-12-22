import React from "react";
import { Layers3, Sparkles, PenTool, Telescope } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";

const icons = [Layers3, Sparkles, PenTool];

export default function Services({ profile }) {
  return (
    <section className="freelance section-wrap section-pad" id="studio">
      <div className="beyond-panel" data-reveal>
        <div>
          <span className="eyebrow"><Telescope size={14} /> OUTSIDE THE CODE</span>
          <h2>Curiosity has<br /><em>no borders.</em></h2>
        </div>
        <p>Communication, collaboration and creative exploration are part of my journey too — from AI/ML, cloud and full-stack workshops to the college English Club.</p>
        <div className="beyond-orb">✧</div>
      </div>

      <SectionTitle eyebrow="INDEPENDENT IDEAS" title="The creative" accent="studio." intro="Areas I enjoy helping with as I grow my experience." />
      <div className="freelance-grid">
        {profile.services.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={s.title} data-reveal><Icon /><h3>{s.title}</h3><p>{s.text}</p></div>
          );
        })}
      </div>
    </section>
  );
}
