import React from "react";
import { GraduationCap } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";

export default function Education({ profile }) {
  return (
    <section className="education section-wrap section-pad" id="education">
      <SectionTitle eyebrow="ACADEMIC JOURNEY" title="Where I" accent="study." />
      <div className="edu-grid">
        {profile.education.map((e) => (
          <article className="edu-card" key={e.school} data-reveal>
            <div className="edu-icon"><GraduationCap size={24} /></div>
            <div className="edu-main">
              <span className="project-type">{e.years}</span>
              <h3>{e.school}</h3>
              <p>{e.degree}</p>
            </div>
            <div className="edu-score"><b>{e.score}</b><span>{e.scoreLabel}</span></div>
          </article>
        ))}
      </div>
    </section>
  );
}
