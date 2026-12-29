"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SiteRuntime() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis;
    let raf;

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.12,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.15,
        lerp: 0.085,
      });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const cursor = document.querySelector(".custom-cursor");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let quickX;
    let quickY;
    const moveCursor = (event) => {
      if (!cursor || !quickX || !quickY) return;
      quickX(event.clientX);
      quickY(event.clientY);
    };
    const cursorEnter = (event) => {
      const target = event.target.closest("[data-cursor]");
      if (!target || !cursor) return;
      cursor.querySelector("span").textContent = target.dataset.cursor || "VIEW";
      cursor.classList.add("is-active");
    };
    const cursorLeave = (event) => {
      if (!event.target.closest("[data-cursor]") || !cursor) return;
      cursor.classList.remove("is-active");
    };

    if (cursor && finePointer && !reduceMotion) {
      quickX = gsap.quickTo(cursor, "x", { duration: 0.34, ease: "power3" });
      quickY = gsap.quickTo(cursor, "y", { duration: 0.34, ease: "power3" });
      window.addEventListener("mousemove", moveCursor, { passive: true });
      document.addEventListener("pointerover", cursorEnter);
      document.addEventListener("pointerout", cursorLeave);
    }

    const magneticItems = Array.from(document.querySelectorAll(".magnetic"));
    const magneticCleanups = magneticItems.map((item) => {
      const xTo = gsap.quickTo(item, "x", { duration: 0.55, ease: "elastic.out(1, 0.45)" });
      const yTo = gsap.quickTo(item, "y", { duration: 0.55, ease: "elastic.out(1, 0.45)" });
      const onMagnetMove = (event) => {
        if (!window.matchMedia("(pointer: fine)").matches) return;
        const rect = item.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        xTo(dx * 0.12);
        yTo(dy * 0.18);
      };
      const onMagnetLeave = () => { xTo(0); yTo(0); };
      item.addEventListener("pointermove", onMagnetMove);
      item.addEventListener("pointerleave", onMagnetLeave);
      return () => {
        item.removeEventListener("pointermove", onMagnetMove);
        item.removeEventListener("pointerleave", onMagnetLeave);
        gsap.set(item, { clearProps: "transform" });
      };
    });

    const onAnchor = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -88, duration: 1.2 });
      else target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      window.history.replaceState(null, "", id);
    };
    document.addEventListener("click", onAnchor);

    return () => {
      document.removeEventListener("click", onAnchor);
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("pointerover", cursorEnter);
      document.removeEventListener("pointerout", cursorLeave);
      magneticCleanups.forEach((cleanup) => cleanup());
      if (raf) gsap.ticker.remove(raf);
      if (lenis) lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
