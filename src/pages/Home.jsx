import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Educerts from "../components/Educerts";
import Contact from "../components/Contact";
import Technologies from "../components/Technologies";
import OtherProjects from "../components/OtherProjects";

const Home = ({ isDark, setIsDark }) => {
  return (
    <>
      <section id="about" className="scroll-mt-24">
        <Hero isDark={isDark} setIsDark={setIsDark} />
      </section>

      <About />

      <Experience isDark={isDark} />

      <section id="projects" className="scroll-mt-24">
        <Projects isDark={isDark} setIsDark={setIsDark} />
        <OtherProjects isDark={isDark} setIsDark={setIsDark} />
      </section>

      <Technologies />

      <section id="educert" className="scroll-mt-24">
        <Educerts isDark={isDark} />
      </section>

      <section id="contact" className="scroll-mt-24">
        <Contact isDark={isDark} />
      </section>
    </>
  );
};

export default Home;
