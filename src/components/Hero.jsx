import { HERO_CONTENT } from "../constants/index";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";

const Hero = () => {
  return (
    <section
      id="about"
      className="flex min-h-[calc(100svh-5rem)] items-center py-10 sm:py-12 md:min-h-[calc(100svh-5rem)] md:items-start md:justify-center md:py-20 lg:min-h-[calc(100svh-7rem)] lg:items-center lg:py-20"
    >
      <div className="mx-auto w-full max-w-4xl lg:ml-[8%] lg:mr-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* INTRODUCTION */}
          <p className="mb-5 font-mono text-sm tracking-wide text-[var(--color-accent)]">
            Hi, my name is
          </p>

          {/* NAME */}
          <h1 className="text-4xl font-bold tracking-tight text-[var(--color-heading)] sm:text-5xl md:text-6xl lg:text-7xl">
            Caleb Adebayo.
          </h1>

          {/* HEADLINE */}
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-tight tracking-tight text-[var(--color-muted)] sm:text-3xl md:text-4xl">
            I build software that works at scale.
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
            {HERO_CONTENT}
          </p>

          {/* ACTIONS */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded border border-[var(--color-accent)] px-5 py-3 font-mono text-xs text-[var(--color-accent)] transition duration-300 hover:bg-[var(--color-accent)]/10"
            >
              Explore my work
              <HiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>

            <a
              href="/Caleb_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3 py-3 font-mono text-xs text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              View resume
              <HiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>

          {/* LOCATION AND EDUCATION */}
          <div className="mt-10 flex flex-col gap-2 font-mono text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:gap-5">
            <span>Vancouver, BC, Canada</span>
            <span className="hidden sm:block">·</span>
            <span>Northeastern University</span>
            <span className="hidden sm:block">·</span>
            <span>M.S. Computer Science</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
