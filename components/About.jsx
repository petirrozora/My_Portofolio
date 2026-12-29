"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const section = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-heading .reveal-line-inner", {
        yPercent: 115, opacity: 0, rotate: 2, stagger: 0.12, duration: 0.95, ease: "power4.out",
        scrollTrigger: { trigger: section.current, start: "top 74%" },
      });
      gsap.from(".about-copy p", {
        y: 28, opacity: 0, stagger: 0.16, duration: 0.85, ease: "power3.out",
        scrollTrigger: { trigger: ".about-copy", start: "top 78%" },
      });
      gsap.from(".fact-cell", {
        y: 22, opacity: 0, stagger: 0.09, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".about-facts", start: "top 84%" },
      });
      gsap.fromTo(".about-orbit", { rotate: -28 }, { rotate: 18, ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: 1.5 } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about section-wrap section-space" id="about" ref={section}>
      <div className="section-kicker"><span>01 / INTRODUCTION</span><i /></div>
      <div className="about-grid">
        <div className="about-heading">
          <h2><span className="reveal-line"><span className="reveal-line-inner">A bit about</span></span><span className="reveal-line"><span className="reveal-line-inner accent-text">the person</span></span><span className="reveal-line"><span className="reveal-line-inner">behind the</span></span><span className="reveal-line"><span className="reveal-line-inner">screen<span className="accent-text">.</span></span></span></h2>
          <div className="about-orbit" aria-hidden="true">✳</div>
        </div>
        <div className="about-body">
          <div className="about-copy">
            <p className="about-lead">I’m Fathir, an Informatics undergraduate at Universitas Singaperbangsa Karawang.</p>
            <p>My interests sit around front-end engineering, software development, and the details that make a digital product feel clear and considered. I enjoy learning by building: starting with a problem, shaping the interface, and connecting it to something useful.</p>
            <p>Away from the screen, I spend time with photography and videography. They have taught me to pay attention to composition, rhythm, and storytelling — things I also value when designing and developing interfaces.</p>
          </div>
          <div className="about-facts">
            <div className="fact-cell"><span>EDUCATION</span><strong>Bachelor of Informatics</strong></div>
            <div className="fact-cell"><span>UNIVERSITY</span><strong>Universitas Singaperbangsa Karawang</strong></div>
            <div className="fact-cell"><span>CURRENTLY</span><strong>Semester 5</strong></div>
            <div className="fact-cell"><span>INTERESTS</span><strong>Web · Visual storytelling</strong></div>
          </div>
          <a className="underlined-link" href="https://github.com/petirrozora" target="_blank" rel="noreferrer">A little more about what I make <ArrowUpRight size={15}/></a>
        </div>
      </div>
    </section>
  );
}
