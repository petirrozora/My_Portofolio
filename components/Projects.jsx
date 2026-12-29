"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const section = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const headingLines = gsap.utils.toArray(".projects-heading .title-line-inner");

      if (!reduceMotion) {
        gsap.from(headingLines, {
          yPercent: 110,
          stagger: 0.13,
          duration: 0.95,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section.current,
            start: "top 78%",
            once: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="projects section-space" id="projects" ref={section}>
      <div className="section-wrap">
        <div className="section-kicker"><span>03 / SELECTED WORK</span><i /></div>
        <div className="projects-heading-row">
          <div>
            <h2 className="projects-heading">
              <span className="title-line"><span className="title-line-inner">Things I’ve</span></span>
              <span className="title-line"><span className="title-line-inner accent-text">been building.</span></span>
            </h2>
            <p>New selected works are currently being curated and will be added soon.</p>
          </div>
        </div>
      </div>

      <div className="projects-foot section-wrap">
        <span>GOOD WORK TAKES ITERATION.</span>
        <a href="https://github.com/petirrozora" target="_blank" rel="noreferrer">
          More on GitHub <Github size={15} />
        </a>
      </div>
    </section>
  );
}