import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

const items = ["About", "Skills", "Experience", "Projects", "Certifications", "Education", "Contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const bar = useRef(null);

  // Scroll progress bar
  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 }
    });
  });

  // Highlight the section in view
  useEffect(() => {
    const triggers = items.map((name) =>
      ScrollTrigger.create({
        trigger: `#${name.toLowerCase()}`,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setActive(name)
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    open ? window.__lenis?.stop() : window.__lenis?.start();
  }, [open]);

  return (
    <>
      <div className="progress" ref={bar} />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Mahisha K — home">M<span>✦</span>K.</a>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main">
          {items.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={active === item ? "active" : ""} onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}
