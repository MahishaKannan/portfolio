import React, { useRef } from "react";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import { gsap, useGSAP } from "../lib/gsap";

export default function Experience({ profile }) {
  const root = useRef(null);

  // The glowing timeline line draws itself as you scroll
  useGSAP(
    () => {
      gsap.fromTo(
        ".timeline-line i",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 60%", scrub: true } }
      );
    },
    { scope: root }
  );

  return (
    <section className="experience section-wrap section-pad" id="experience" ref={root}>
      <SectionTitle eyebrow="WHERE I LEARNED BY DOING" title="Experience &" accent="growth." />
      <div className="timeline">
        <div className="timeline-line"><i /></div>
        {profile.experience.map((job) => (
          <article className="experience-card" key={job.role} data-reveal>
            <div className="experience-icon"><BriefcaseBusiness size={24} /></div>
            <div className="experience-main">
              <span className="project-type">{job.date.toUpperCase()} · {job.mode.toUpperCase()}</span>
              <h3>{job.role}</h3>
              <h4>{job.company}</h4>
              <ul>
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {job.link && (
                <a className="text-link" href={job.link} target="_blank" rel="noreferrer">
                  View certificate <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
