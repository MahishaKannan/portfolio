import React, { useState } from "react";
import { useProfile } from "./hooks/useProfile";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "./lib/gsap";

import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Certifications from "./components/Certifications.jsx";
import Education from "./components/Education.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import StarField from "./components/StarField.jsx";

export default function App() {
  const profile = useProfile();
  const [ready, setReady] = useState(false);
  useSmoothScroll();

  // Site-wide scroll reveals: any element with data-reveal fades/slides in once.
  useGSAP(
    () => {
      if (!ready) return;
      if (prefersReducedMotion()) {
        gsap.set("[data-reveal]", { opacity: 1, y: 0 });
        return;
      }
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true })
      });
      ScrollTrigger.refresh();
    },
    { dependencies: [ready, profile] }
  );

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <StarField />
      <Nav profile={profile} />
      <main>
        <Hero profile={profile} ready={ready} />
        <About profile={profile} />
        <Skills profile={profile} />
        <Experience profile={profile} />
        <Projects profile={profile} />
        <Certifications profile={profile} />
        <Education profile={profile} />
        <Services profile={profile} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
