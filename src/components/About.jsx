import { motion } from "framer-motion";
import profilePic from "../assets/calebProfile.webp";

const About = () => {
  const highlight =
    "font-medium text-[var(--color-accent)] transition-colors duration-200";

  return (
    <section id="about-me" className="py-20 md:py-24">
      <div className="mx-auto max-w-4xl lg:ml-[8%] lg:mr-0">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center gap-4"
        >
          <h2 className="whitespace-nowrap text-xl font-semibold tracking-tight text-[var(--color-heading)] sm:text-2xl">
            <span className="mr-2 font-mono text-sm font-normal text-[var(--color-accent)]">
              02.
            </span>
            About Me
          </h2>

          <div className="h-px w-full max-w-xs bg-[var(--color-border)]" />
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="grid items-start gap-10 md:grid-cols-[3fr_2fr]">
          {/* INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm leading-relaxed text-[var(--color-text)] sm:text-base"
          >
            <p className="mb-5">
              Hello! I'm Caleb, a{" "}
              <span className={highlight}>software engineer</span> who enjoys
              building useful, reliable, and accessible digital experiences. My
              work spans <span className={highlight}>frontend development</span>
              , <span className={highlight}>full-stack engineering</span>, and
              production systems.
            </p>

            <p className="mb-5">
              I've worked across <span className={highlight}>fintech</span>,
              enterprise technology, and product development, building
              responsive web applications, reusable components, and REST API
              integrations. I've also supported{" "}
              <span className={highlight}>
                business-critical systems serving millions of users
              </span>
              .
            </p>

            <p className="mb-5">
              Beyond development, I have experience in{" "}
              <span className={highlight}>production monitoring</span>,{" "}
              <span className={highlight}>troubleshooting</span>, and{" "}
              <span className={highlight}>automation</span>. I enjoy
              understanding how systems work behind the scenes and finding
              practical ways to make software more maintainable and dependable.
            </p>

            <p>
              I'm currently pursuing an M.S. in Computer Science at{" "}
              <span className={highlight}>Northeastern University</span> in
              Vancouver, while continuing to grow as a software engineer.
            </p>
          </motion.div>

          {/* PROFILE IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto w-full max-w-[240px] md:mt-2"
          >
            <div className="group relative">
              <div className="absolute -right-3 -bottom-3 h-full w-full rounded border-2 border-[var(--color-accent)] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

              <div className="relative overflow-hidden rounded bg-[var(--color-surface)]">
                <img
                  src={profilePic}
                  alt="Caleb Adebayo"
                  className="aspect-square w-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-[var(--color-accent)]/15 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
