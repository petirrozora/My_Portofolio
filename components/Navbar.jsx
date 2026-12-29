"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import gsap from "gsap";

const links = [
  ["about", "About"],
  ["experience", "Experience"],
  ["toolkit", "Toolkit"],
];

export default function Navbar() {
  const navRef = useRef(null);
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("fih-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = stored ? stored === "dark" : prefersDark;

    document.documentElement.dataset.theme = next ? "dark" : "light";
    const id = requestAnimationFrame(() => setDark(next));

    const ctx = gsap.context(() => {
      if (navRef.current) {
        gsap.fromTo(
          navRef.current,
          { y: -24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.15 }
        );
      }
    }, navRef);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    ["hero", ...links.map(([sectionId]) => sectionId), "contact"].forEach((sectionId) => {
      const node = document.getElementById(sectionId);
      if (node) observer.observe(node);
    });

    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("fih-theme", next ? "dark" : "light");
  };

  return (
    <header className="nav-shell">
      <nav className="site-nav" ref={navRef} aria-label="Main navigation">
        <a className="wordmark" href="#hero" aria-label="Fathir home">
          Fortmillian<span>.</span>
        </a>
        <div className="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact">
            Let’s talk <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>
        </div>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {links.map(([id, label], index) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            <span>0{index + 1}</span>
            {label}
            <ArrowUpRight size={17} />
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)}>
          <span>0{links.length + 1}</span>
          Let’s talk
          <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}