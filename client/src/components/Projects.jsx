import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionTitle from "./SectionTitle.jsx";
import ProjectArt from "./ProjectArt.jsx";
import { GithubIcon } from "./Icons.jsx";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/gsap";

const SPARKS = 14;

function Tilt({ children, className }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, { rotateY: x * 8, rotateX: -y * 8, duration: 0.5, ease: "power2.out", transformPerspective: 900 });
    ref.current.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "elastic.out(1,0.5)" });
  return <article ref={ref} className={className} onPointerMove={move} onPointerLeave={leave}>{children}</article>;
}

// "Portal" entrance: a glowing ring opens, the card unfolds out of it in 3D,
// stardust bursts outward, the contents rise one by one and a holographic sheen sweeps across.
function portalReveal(shell) {
  const card = shell.querySelector(".project-card");
  const ring = shell.querySelector(".portal-ring");
  const core = shell.querySelector(".portal-core");
  const sparks = shell.querySelectorAll(".spark");
  const parts = card.querySelectorAll(
    ".project-number, .project-art, .project-info, .project-metrics > div, .project-points li, .project-tags span, .card-cta"
  );

  const tl = gsap.timeline({ onComplete: () => card.classList.add("revealed") });
  tl.set(card, { autoAlpha: 1 })
    // 1. the portal ignites
    .fromTo(core, { scale: 0, autoAlpha: 1 }, { scale: 1.4, autoAlpha: 0, duration: 0.9, ease: "power2.out" }, 0)
    .fromTo(ring, { scale: 0.2, autoAlpha: 0, rotate: -90 }, { scale: 1, autoAlpha: 1, rotate: 0, duration: 0.55, ease: "back.out(2)" }, 0)
    .to(ring, { scale: 7, autoAlpha: 0, duration: 1, ease: "power3.in" }, 0.45)
    // 2. the card unfolds out of the portal
    .fromTo(
      card,
      { clipPath: "circle(0% at 50% 42%)", rotateX: 28, rotateY: -14, y: 90, scale: 0.82 },
      { clipPath: "circle(150% at 50% 42%)", rotateX: 0, rotateY: 0, y: 0, scale: 1, duration: 1.5, ease: "expo.out", transformPerspective: 1100, clearProps: "clipPath" },
      0.4
    )
    // 3. stardust bursts outward
    .fromTo(
      sparks,
      { x: 0, y: 0, scale: 0, autoAlpha: 1 },
      {
        x: (i) => Math.cos((i / sparks.length) * Math.PI * 2) * gsap.utils.random(140, 300),
        y: (i) => Math.sin((i / sparks.length) * Math.PI * 2) * gsap.utils.random(110, 240),
        scale: () => gsap.utils.random(0.6, 1.4),
        rotate: () => gsap.utils.random(-180, 180),
        autoAlpha: 0,
        duration: 1.4,
        ease: "power3.out",
        stagger: 0.015
      },
      0.45
    )
    // 4. contents rise in sequence
    .fromTo(parts, { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.045 }, 0.75);
  return tl;
}

export default function Projects({ profile }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const shells = gsap.utils.toArray(".card-shell", root.current);
      if (prefersReducedMotion()) return;
      gsap.set(shells.map((s) => s.querySelector(".project-card")), { autoAlpha: 0 });

      // Normal vertical scrolling: each card opens its portal as it scrolls into view.
      // Cards side by side open one after another for a cascading effect.
      shells.forEach((shell, i) => {
        const tl = portalReveal(shell).pause();
        ScrollTrigger.create({
          trigger: shell,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.delayedCall(i === 2 ? 0.2 : 0, () => tl.play())
        });
      });
    },
    { scope: root, dependencies: [profile.projects.length] }
  );

  return (
    <section className="projects section-pad" id="projects" ref={root}>
      <div className="project-layout">
        <div className="section-wrap">
          <SectionTitle
            eyebrow="SELECTED CREATIONS"
            title="Ideas turned into"
            accent="projects."
            intro="From a Generative AI career platform to a women's safety app — things I've designed, built and shipped."
          />
        </div>
        <div className="section-wrap project-grid">
          {profile.projects.map((p, i) => (
            <div className={`card-shell ${p.featured ? "featured" : ""}`} key={p.name}>
              <span className="portal-core" aria-hidden="true" />
              <span className="portal-ring" aria-hidden="true" />
              <span className="sparks" aria-hidden="true">
                {Array.from({ length: SPARKS }, (_, k) => <i className="spark" key={k}>{k % 3 ? "✦" : "✧"}</i>)}
              </span>

              <Tilt className="project-card">
                <div className="project-number">{String(i + 1).padStart(2, "0")} / {p.featured ? "FEATURED PROJECT" : "PROJECT"}</div>
                <ProjectArt kind={p.art} />
                <div className="project-body">
                <div className="project-info">
                  <div>
                    <span className="project-type">{p.subtitle.toUpperCase()}</span>
                    <h3>{p.name}</h3>
                  </div>
                  <a className="round-arrow" href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`}><ArrowUpRight /></a>
                </div>
                {p.metrics && (
                  <div className="project-metrics">
                    {p.metrics.map((m) => <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}
                  </div>
                )}
                <ul className="project-points">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                <div className="project-tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <a className="button secondary small card-cta" href={p.github} target="_blank" rel="noreferrer"><GithubIcon /> View code on GitHub</a>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
