"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, MoveDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef(null);
  const photo = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) return;
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.75 })
        .from(".hero-title-line", { yPercent: 115, rotate: 2.5, duration: 1.05, stagger: 0.13 }, "-=0.35")
        .from(".hero-copy", { y: 22, opacity: 0, duration: 0.8 }, "-=0.52")
        .from(".hero-cta > *", { y: 18, opacity: 0, stagger: 0.1, duration: 0.65 }, "-=0.48")
        .from(".hero-photo-wrap", { clipPath: "inset(12% 0 12% 0)", y: 45, opacity: 0, duration: 1.1 }, "-=0.85")
        .from(".hero-photo-note", { y: 18, opacity: 0, duration: 0.6 }, "-=0.45")
        .from(".hero-meta > span", { y: 10, opacity: 0, stagger: 0.08, duration: 0.5 }, "-=0.4");

      gsap.to(photo.current, {
        yPercent: 10,
        scale: 1.045,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 1.1 },
      });
      gsap.to(".hero-side-index", {
        y: -30,
        opacity: 0.45,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      const image = photo.current;
      const onMove = (event) => {
        const rect = image.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        gsap.to(image, { rotateY: x * 3.5, rotateX: -y * 3.5, transformPerspective: 900, duration: 0.65, ease: "power2.out" });
      };
      const onLeave = () => gsap.to(image, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1, 0.55)" });
      image?.addEventListener("pointermove", onMove);
      image?.addEventListener("pointerleave", onLeave);
      return () => { image?.removeEventListener("pointermove", onMove); image?.removeEventListener("pointerleave", onLeave); };
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero section-wrap" id="hero" ref={root}>
      <div className="hero-layout">
        <div className="hero-content">
          <p className="eyebrow hero-kicker"><i /> INFORMATICS STUDENT <b>·</b> FRONT-END DEVELOPER</p>
          <h1 className="hero-title" aria-label="Fathir Ilham Hendri">
            <span className="hero-title-mask"><span className="hero-title-line">Fathir</span></span>
            <span className="hero-title-mask accent-mask"><span className="hero-title-line hero-accent">Ilham Hendri<span className="period">.</span></span></span>
          </h1>
          <p className="hero-copy">I’m an Informatics student who enjoys turning ideas into thoughtful digital experiences. I work across front-end development, web applications, and visual storytelling.</p>
          <div className="hero-cta">
            <a href="#projects" className="button button-dark magnetic" data-cursor="EXPLORE">Explore selected work <ArrowUpRight size={16}/></a>
            <a href="#about" className="text-link">A little about me <ArrowDownRight size={16}/></a>
          </div>
          <div className="hero-meta">
            <span><i /> Based in Indonesia</span>
            <span><i /> UNSIKA · Informatics</span>
            <span><i /> Open to collaboration</span>
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-side-index">PORTFOLIO&nbsp; / &nbsp;2026</span>
          <div className="hero-photo-wrap" ref={photo} data-cursor="HELLO">
            <div className="hero-photo-placeholder">
              <img src="/images/profile.jpg" alt="Portrait of Fathir Ilham Hendri" onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.parentElement.classList.add("is-placeholder"); }} />
              <div className="portrait-fallback"><small>ADD YOUR PORTRAIT<br/>TO /public/images/profile.jpg</small></div>
            </div>
            <div className="photo-grain" />
          </div>
          <div className="hero-photo-note"><span className="note-star">✳</span><span>CURIOUS BY NATURE<br/>BUILDING WITH INTENTION</span></div>
          <span className="hero-visual-caption">A work in progress, by design.</span>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><MoveDown size={16}/></a>
      <div className="hero-bg-mark" aria-hidden="true">F.</div>
    </section>
  );
}
