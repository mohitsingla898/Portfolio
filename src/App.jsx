import { useRef } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./sections/About.jsx";
import Achievements from "./sections/Achievements.jsx";
import Contact from "./sections/Contact.jsx";
import Education from "./sections/Education.jsx";
import Experience from "./sections/Experience.jsx";
import Hero from "./sections/Hero.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import { useReveal } from "./lib/useReveal.js";
import { useSmoothScroll } from "./lib/useSmoothScroll.js";

export default function App() {
  const main = useRef(null);
  useSmoothScroll();
  useReveal(main);

  return (
    <>
      <Header />
      <main ref={main}>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
