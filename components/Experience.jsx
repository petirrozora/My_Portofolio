"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    no: "01", date: "AUG 2025 — PRESENT", type: "PROFESSIONAL EXPERIENCE", title: "Web Developer Intern", place: "Bowo Jok · Bekasi",
    description: "Worked on a responsive product catalogue website, including authentication, product management, image uploads, and an admin dashboard.",
    detail: "FRONT-END / WEB DEVELOPMENT",
  },
  {
    no: "02", date: "SEP 2023 — PRESENT", type: "EDUCATION", title: "Bachelor of Informatics", place: "Universitas Singaperbangsa Karawang",
    description: "Studying informatics with interests in software engineering, web development, and data mining.",
    detail: "UNDERGRADUATE · SEMESTER 5",
  },
  {
    no: "03", date: "2020 — 2023", type: "EDUCATION", title: "Natural Sciences", place: "SMA Negeri 6 Bekasi",
    description: "Built an academic foundation in mathematics, logic, and the natural sciences.",
    detail: "BEKASI · INDONESIA",
  },
];

export default function Experience() {
  const section = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".journey-title .title-line-inner", {
        yPercent: 110, stagger: 0.12, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: section.current, start: "top 75%" },
      });
      gsap.from(".journey-row", {
        y: 55, opacity: 0, stagger: 0.18, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".journey-list", start: "top 80%" },
      });
      gsap.fromTo(".journey-progress", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".journey-list", start: "top 55%", end: "bottom 70%", scrub: true } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className="experience section-wrap section-space" id="experience" ref={section}>
      <div className="section-kicker"><span>02 / THE JOURNEY</span><i /></div>
      <div className="journey-heading-row">
        <h2 className="journey-title"><span className="title-line"><span className="title-line-inner">Experience &</span></span><span className="title-line"><span className="title-line-inner accent-text">education.</span></span></h2>
        <p>A few chapters that have shaped the way I learn, collaborate, and build.</p>
      </div>
      <div className="journey-list">
        <div className="journey-progress" />
        {milestones.map((item) => (
          <article className="journey-row" key={item.no}>
            <div className="journey-date"><span>{item.no}</span><time>{item.date}</time></div>
            <div className="journey-main">
              <span className="journey-type">{item.type}</span>
              <h3>{item.title}</h3>
              <a className="journey-place" href={item.no === "02" ? "https://unsika.ac.id/" : "#experience"} target={item.no === "02" ? "_blank" : undefined} rel={item.no === "02" ? "noreferrer" : undefined}>{item.place} {item.no === "02" && <ArrowUpRight size={13}/>}</a>
              <p>{item.description}</p>
            </div>
            <div className="journey-detail">{item.detail}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
