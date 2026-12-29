import SiteRuntime from "@/components/SiteRuntime";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Toolkit from "@/components/Toolkit";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteRuntime />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
      <div className="custom-cursor" aria-hidden="true"><span>VIEW</span></div>
    </>
  );
}
