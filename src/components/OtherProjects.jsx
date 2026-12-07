import { PROJECTS } from "../constants/index";
import { motion } from "framer-motion";
import { FiFolder, FiGithub, FiExternalLink } from "react-icons/fi";

const OtherProjects = () => {
  // The projects after Driveora, Drive and Moon
  const otherProjects = PROJECTS.slice(3);

  return (
    <section className="pb-20 md:pb-24">
      <div className="mx-auto max-w-5xl lg:ml-[8%] lg:mr-0">
        {/* SECTION HEADING */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center text-xl font-bold text-[var(--color-heading)] sm:text-2xl"
        >
          Other Noteworthy Projects
        </motion.h2>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex h-full flex-col rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:shadow-lg"
            >
              {/* CARD HEADER */}
              <div className="mb-6 flex items-center justify-between">
                <FiFolder className="text-3xl text-[var(--color-accent)]" />

                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="text-lg text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      <FiGithub />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="text-lg text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>

              {/* PROJECT TITLE */}
              <h3 className="mb-3 text-lg font-semibold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-accent)]">
                {project.title.split(" — ")[0]}
              </h3>

              {/* DESCRIPTION */}
              <p className="mb-6 flex-grow text-sm leading-relaxed text-[var(--color-text)]">
                {project.description}
              </p>

              {/* TECHNOLOGIES */}
              <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-2 font-mono text-[10px] text-[var(--color-muted)] sm:text-[11px]">
                {project.technologies.slice(0, 5).map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OtherProjects;
