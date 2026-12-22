import React from "react";
import { Award, ArrowUpRight, Trophy } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";

export default function Certifications({ profile }) {
  return (
    <section className="certificates section-wrap section-pad" id="certifications">
      <SectionTitle
        eyebrow="LEARNING MILESTONES"
        title="Certifications &"
        accent="achievements."
        intro="Verified credentials in AI, cloud, networking and data science. Every card opens the original certificate."
      />
      <div className="certificate-grid">
        {profile.certifications.map((c, i) => (
          <a className="certificate-card" key={c.name} href={c.url} target="_blank" rel="noreferrer" data-reveal>
            <span className="certificate-index">{String(i + 1).padStart(2, "0")}</span>
            <div className="certificate-icon"><Award size={23} /></div>
            <h3>{c.name}</h3>
            <p>{c.issuer}</p>
            <span className="certificate-hint">VIEW CERTIFICATE <ArrowUpRight size={12} /></span>
          </a>
        ))}
      </div>

      <div className="achievement-row">
        {profile.achievements.map((a) => (
          <div className="achievement" key={a.title} data-reveal>
            <Trophy size={20} />
            <div><h3>{a.title}</h3><p>{a.text}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}
