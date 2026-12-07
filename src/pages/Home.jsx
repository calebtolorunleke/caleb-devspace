import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Educerts from "../components/Educerts";
import Contact from "../components/Contact";
import Technologies from "../components/Technologies";
import OtherProjects from "../components/OtherProjects";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Experience />

      <Projects />
      <OtherProjects />

      <Technologies />
      <Educerts />
      <Contact />
    </>
  );
};

export default Home;
