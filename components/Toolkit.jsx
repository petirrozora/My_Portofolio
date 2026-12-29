"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const groups = [
  { name: "FRONT-END", tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { name: "BACK-END & DATA", tools: ["Node.js", "PHP", "Laravel", "Python", "MySQL", "PostgreSQL", "REST API"] },
  { name: "WORKFLOW", tools: ["Git", "GitHub", "Figma", "VS Code", "Postman", "Flutter"] },
];

export default function Toolkit() {
  const section = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".toolkit-title .title-line-inner", { yPercent: 110, stagger: 0.12, duration: 0.95, ease: "power4.out", scrollTrigger: { trigger: section.current, start: "top 78%" } });
      gsap.from(".tool-group", { y: 28, opacity: 0, stagger: 0.16, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".tool-groups", start: "top 83%" } });
      gsap.from(".tool-chip", { y: 14, opacity: 0, stagger: 0.025, duration: 0.45, ease: "power2.out", scrollTrigger: { trigger: ".tool-groups", start: "top 78%" } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className="toolkit section-wrap section-space" id="toolkit" ref={section}>
      <div className="section-kicker"><span>04 / TOOLKIT</span><i /></div>
      <div className="toolkit-heading-row">
        <h2 className="toolkit-title"><span className="title-line"><span className="title-line-inner">Tools of the</span></span><span className="title-line"><span className="title-line-inner accent-text">trade.</span></span></h2>
        <p>Technologies I’ve used while learning, experimenting, and developing projects.</p>
      </div>
      <div className="tool-groups">
        {groups.map((group, index) => (
          <div className="tool-group" key={group.name}>
            <div className="tool-group-head"><span>0{index + 1}</span><h3>{group.name}</h3></div>
            <div className="tool-chips">{group.tools.map((tool) => <span className="tool-chip" key={tool}>{tool}</span>)}</div>
          </div>
        ))}
      </div>
      <div className="toolkit-note"><span>NOT A CHECKLIST.</span><span>JUST THINGS I KEEP GETTING BETTER AT <i>↗</i></span></div>
    </section>
  );
}
