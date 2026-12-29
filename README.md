# Fathir Ilham Hendri — Portfolio v2.1

An editorial, motion-led portfolio rebuild using **Next.js 16, React 19, GSAP ScrollTrigger, and Lenis**. The visual direction keeps the warm paper / charcoal / terracotta palette from the supplied references, while adding more expressive composition and motion.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For production validation:

```bash
npm run build
npm start
```

## Before publishing

1. Add your own portrait photo at `public/images/profile.jpg` (recommended portrait ratio 4:5, at least 900px tall). The hero has a designed fallback while the photo is missing.
2. Review the experience entry for Bowo Jok and confirm its date / description are still accurate.
3. Review the selected project links in `components/Projects.jsx`. They are carried over from the previous portfolio source and can be replaced or removed.
4. Confirm the social links and email in `components/Contact.jsx` and `components/Navbar.jsx`.
5. Deploy the new project to Vercel, or move the `app`, `components`, `public`, and config files into the existing Next.js repository.

## Motion system

### v2.1 scroll fix

The previous desktop project showcase used a pinned `ScrollTrigger` section to map vertical wheel movement to horizontal track movement. That could feel like the page was stuck while only the cards moved. In this version, pinning and horizontal track translation have been removed. The cards use per-card `ScrollTrigger` reveals in a normal responsive grid, preserving GSAP motion without taking control of the page scroll.


- **GSAP intro timeline:** kicker, split headline lines, copy, CTAs, portrait, and meta row enter in sequence.
- **Hero parallax:** portrait depth and side index respond to scroll; a subtle pointer tilt is enabled on fine pointers.
- **ScrollTrigger reveals:** section headings, facts, timeline rows, and toolkit groups animate as they enter view.
- **Natural-flow project gallery:** projects are shown in a responsive two-column editorial grid (one column on mobile). Each card reveals independently as it enters the viewport. The project section does not pin, hijack wheel input, or translate the gallery horizontally, so normal page scrolling remains continuous.
- **Lenis:** smooth wheel scrolling is synchronized with GSAP ScrollTrigger.
- **Micro-interactions:** custom cursor labels on desktop, responsive navigation, theme persistence, animated project artwork, and marquee.
- **Accessibility:** `prefers-reduced-motion` disables the more expressive motion. Project cards remain in normal document flow at every viewport size.

## Project structure

```text
app/
  globals.css
  layout.js
  page.js
components/
  About.jsx
  Contact.jsx
  Experience.jsx
  Footer.jsx
  Hero.jsx
  Marquee.jsx
  Navbar.jsx
  Projects.jsx
  SiteRuntime.jsx
  Toolkit.jsx
public/
  images/
```

## Design notes

The page is intentionally not a component-card grid. It uses oversized display typography, asymmetrical hero composition, fine editorial rules, numbered section markers, a timeline, CSS-built project preview artwork, and a dark contact panel. Project preview art is illustrative UI artwork, not a screenshot of a shipped product.
