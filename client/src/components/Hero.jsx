import React, { Suspense, lazy, useRef } from "react";
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import Magnetic from "./Magnetic.jsx";
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from "./Icons.jsx";

const CosmicScene = lazy(() => import("./CosmicScene.jsx"));

export default function Hero({ profile, ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      if (prefersReducedMotion()) {
        gsap.set(".hero [data-hero]", { opacity: 1, y: 0 });
        gsap.set(".hero-name", { autoAlpha: 1 });
        return;
      }
      gsap.set(".hero-name", { autoAlpha: 1 });
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(".hero-name .char", { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.06 })
        .to(".hero [data-hero]", { opacity: 1, y: 0, duration: 1, stagger: 0.09 }, "-=0.9");
      // Parallax: hero copy drifts up and fades as you scroll away
      gsap.to(".hero-copy", {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true }
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section className="hero section-wrap" id="home" ref={root}>
      <div className="hero-copy">
        <div className="availability" data-hero><span /> {profile.available}</div>
        <p className="hero-kicker" data-hero>HELLO, UNIVERSE — I'M <span>✧</span></p>
        <h1 className="hero-name" aria-label={`${profile.firstName}.`}>
          <span className="line" aria-hidden="true">
            {profile.firstName.split("").map((c, i, a) => (
              <span className="char grad" key={i} style={{ backgroundPosition: `${(i / (a.length - 1)) * 100}% 0` }}>{c}</span>
            ))}
            <span className="char dot">.</span>
          </span>
        </h1>
        <h2 className="hero-role" data-hero>{profile.role.split("&")[0]}&amp; <em>{profile.role.split("&")[1]?.trim()}</em></h2>
        <p className="hero-description" data-hero>{profile.intro}</p>
        <div className="hero-actions" data-hero>
          <Magnetic><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a></Magnetic>
          <Magnetic><a className="button secondary" href="#contact">Let's talk <ArrowDown size={16} /></a></Magnetic>
        </div>
        <div className="hero-socials" data-hero>
          <a href={profile.links.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer"><LeetcodeIcon /> LeetCode</a>
          <span className="social-divider" />
          <span className="loc"><MapPin size={14} /> CHENNAI, INDIA</span>
        </div>
      </div>

      <div className="hero-art">
        <Suspense fallback={<div className="hero-canvas fallback-planet" />}>
          <CosmicScene />
        </Suspense>
        <div className="floating-tag tag-top" data-hero><Sparkles size={14} /> creating my own orbit</div>
        <div className="floating-tag tag-bottom" data-hero>B.TECH · INFORMATION TECHNOLOGY · CGPA 9.20</div>
      </div>

      <a href="#about" className="scroll-cue" data-hero><span /> SCROLL TO EXPLORE</a>
    </section>
  );
}
