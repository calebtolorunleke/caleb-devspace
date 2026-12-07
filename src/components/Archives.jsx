import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowLeft, HiArrowUpRight } from "react-icons/hi2";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PROJECTS } from "../constants/index";

const Archives = () => {
  return (
    <section className="min-h-screen pb-24 pt-10">
      <div className="mx-auto max-w-5xl lg:ml-[8%] lg:mr-0">
        <Link
          to="/"
          className="mb-12 inline-flex items-center gap-2 font-mono text-sm text-[var(--color-accent)] transition-colors hover:text-[var(--color-heading)]"
        >
          <HiArrowLeft />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 font-mono text-sm text-[var(--color-accent)]">
            A collection of my work
          </p>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-[var(--color-heading)] sm:text-4xl">
            Project Archive
          </h1>

          <p className="mb-12 max-w-xl text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
            A collection of projects I've built, contributed to, and explored
            across software engineering, web development, and cloud
            technologies.
          </p>
        </motion.div>

        {/* Desktop archive table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)] font-mono text-xs text-[var(--color-muted)]">
                <th className="py-4 pr-6 font-medium">#</th>
                <th className="py-4 pr-6 font-medium">Project</th>
                <th className="py-4 pr-6 font-medium">Category</th>
                <th className="py-4 pr-6 font-medium">Built with</th>
                <th className="py-4 font-medium">Links</th>
              </tr>
            </thead>

            <tbody>
              {PROJECTS.map((project, index) => (
                <motion.tr
                  key={project.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="group border-b border-[var(--color-border)]/70 transition-colors hover:bg-[var(--color-surface)]/50"
                >
                  <td className="py-6 pr-6 font-mono text-xs text-[var(--color-muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </td>

                  <td className="py-6 pr-6">
                    <span className="font-medium text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-accent)]">
                      {project.title.split(" — ")[0]}
                    </span>
                  </td>

                  <td className="py-6 pr-6 text-sm text-[var(--color-text)]">
                    {project.category?.split(" · ")[0] || "Software"}
                  </td>

                  <td className="py-6 pr-6">
                    <div className="flex max-w-xs flex-wrap gap-x-2 gap-y-1">
                      {project.technologies.slice(0, 5).map((technology) => (
                        <span
                          key={technology}
                          className="font-mono text-[11px] text-[var(--color-muted)]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="py-6">
                    <div className="flex items-center gap-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="text-base text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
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
                          className="text-base text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                        >
                          <FiExternalLink />
                        </a>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile archive layout */}
        <div className="space-y-5 md:hidden">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="border-b border-[var(--color-border)] pb-5"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--color-muted)]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="text-[var(--color-muted)] hover:text-[var(--color-accent)]"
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
                      className="text-[var(--color-muted)] hover:text-[var(--color-accent)]"
                    >
                      <HiArrowUpRight />
                    </a>
                  )}
                </div>
              </div>

              <h2 className="mb-1 font-semibold text-[var(--color-heading)]">
                {project.title.split(" — ")[0]}
              </h2>

              <p className="mb-3 text-xs text-[var(--color-muted)]">
                {project.category?.split(" · ")[0] || "Software"}
              </p>

              <div className="flex flex-wrap gap-x-3 gap-y-2">
                {project.technologies.slice(0, 5).map((technology) => (
                  <span
                    key={technology}
                    className="font-mono text-[11px] text-[var(--color-muted)]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Archives;
