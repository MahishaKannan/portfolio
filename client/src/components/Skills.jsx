import React from "react";
import { Code2 } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";

export default function Skills({ profile }) {
  const all = profile.skills.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];

  return (
    <section className="skills section-pad" id="skills">
      <div className="section-wrap">
        <SectionTitle
          eyebrow="MY TOOLKIT"
          title="Things I love"
          accent="working with."
          intro="The languages, frameworks and foundations I use to design, build and ship software."
        />
      </div>

      {/* Infinite dual marquee */}
      <div className="marquee" aria-hidden="true">
        {rows.map((row, r) => (
          <div className={`marquee-track ${r ? "reverse" : ""}`} key={r}>
            {[...row, ...row].map((s, i) => (
              <span className="marquee-item" key={i}><i>✦</i>{s}</span>
            ))}
          </div>
        ))}
      </div>

      <div className="section-wrap">
        <div className="skill-groups">
          {profile.skills.map((g, gi) => (
            <div className={`skill-group tone-${gi % 3}`} key={g.group} data-reveal>
              <h3>{g.group}</h3>
              <div className="skill-cloud">
                {g.items.map((s) => (
                  <span className="skill-pill" key={s}><span className="skill-dot" />{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="skill-note" data-reveal><Code2 size={18} /> Always learning. Always adding another tool to the toolkit.</div>
      </div>
    </section>
  );
}
