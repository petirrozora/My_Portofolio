"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const section = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-label, .contact-title-line, .contact-copy, .contact-links", {
        y: 38, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power4.out",
        scrollTrigger: { trigger: section.current, start: "top 72%" },
      });
      gsap.from(".contact-orbit", { rotate: -45, scale: 0.65, opacity: 0, duration: 1.2, ease: "back.out(1.4)", scrollTrigger: { trigger: section.current, start: "top 75%" } });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className="contact section-wrap" id="contact" ref={section}>
      <div className="contact-inner">
        <div className="contact-left">
          <div className="section-kicker contact-label"><span>05 / GET IN TOUCH</span><i /></div>
          <h2><span className="contact-title-line">Have something</span><span className="contact-title-line">good in mind<span className="contact-dot">?</span></span></h2>
          <p className="contact-copy">I’m always open to thoughtful conversations, collaborations, and opportunities to build something useful.</p>
          <div className="contact-orbit" aria-hidden="true">✳</div>
        </div>
        <div className="contact-right">
          <a className="email-link magnetic" href="mailto:fathir.ilham2405@gmail.com" data-cursor="SAY HELLO"><Mail size={19}/><span>fathir.ilham2405@gmail.com</span><ArrowUpRight size={18}/></a>
          <div className="contact-links">
            <a href="https://github.com/petirrozora" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
            <a href="https://linkedin.com/in/petirrozora" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
            <a href="https://instagram.com/fathirr.hndri" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a>
          </div>
          <span className="contact-availability"><i/> AVAILABLE FOR A GOOD CONVERSATION</span>
        </div>
      </div>
    </section>
  );
}
