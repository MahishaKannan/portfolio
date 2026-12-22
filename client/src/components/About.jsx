import React, { useRef, useState } from "react";
import SectionTitle from "./SectionTitle.jsx";
import Counter from "./Counter.jsx";
import { gsap, useGSAP } from "../lib/gsap";

export default function About({ profile }) {
  const [photo, setPhoto] = useState(true);
  const root = useRef(null);

  useGSAP(
    () => {
      gsap.to(".about-photo-card", {
        rotate: 2,
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true }
      });
    },
    { scope: root }
  );

  return (
    <section className="about section-wrap section-pad" id="about" ref={root}>
      <div className="about-visual" data-reveal>
        <div className="about-orbit" />
        <div className="about-photo-card">
          {photo ? (
            <img src="/images/mahisha-photo-2.jpg" alt="Portrait of Mahisha K" onError={() => setPhoto(false)} />
          ) : (
            <div className="photo-placeholder"><span>MK</span><small>Mahisha K</small></div>
          )}
        </div>
        <div className="sticker">made of<br /><em>curiosity</em> ✦</div>
      </div>

      <div className="about-copy">
        <SectionTitle eyebrow="BEHIND THE SCREEN" title="A little about" accent="me." />
        <p className="lead" data-reveal>{profile.about[0]}</p>
        {profile.about.slice(1).map((p, i) => <p key={i} data-reveal>{p}</p>)}
        <div className="stats-grid">
          {profile.stats.map((s) => (
            <div className="stat-card" key={s.label} data-reveal>
              <Counter value={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
