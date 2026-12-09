import { PROJECTS } from "../constants/index";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const FeaturedProject = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-0"
    >
      {/* PROJECT IMAGE */}
      <a
        href={project.demo || project.github || "#"}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative z-0 block overflow-hidden rounded-md md:row-start-1 ${
          isEven
            ? "md:col-span-7 md:col-start-1"
            : "md:col-span-7 md:col-start-6"
        }`}
      >
        <div className="absolute inset-0 z-10 bg-[var(--color-accent)]/20 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />

        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="aspect-video max-h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>

      {/* PROJECT DETAILS */}
      <div
        className={`relative z-20 md:col-span-7 md:row-start-1 ${
          isEven
            ? "md:col-start-6 md:text-right"
            : "md:col-start-1 md:text-left"
        }`}
      >
        {/* FEATURED LABEL */}
        <p className="mb-2 font-mono text-xs tracking-wide text-[var(--color-accent)]">
          Featured Project
        </p>

        {/* PROJECT TITLE */}
        <h3 className="mb-5 text-2xl font-bold tracking-tight text-[var(--color-heading)] sm:text-3xl">
          <a
            href={project.demo || project.github || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            {project.title.split(" — ")[0]}
          </a>
        </h3>

        {/* DESCRIPTION PANEL */}
        <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-xl sm:p-6">
          <p className="text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
            {project.description}
          </p>
        </div>

        {/* TECHNOLOGIES — ON BACKGROUND */}
        <ul
          className={`mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-[var(--color-muted)] ${
            isEven ? "md:justify-end" : "md:justify-start"
          }`}
        >
          {project.technologies.slice(0, 6).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        {/* PROJECT LINKS — ON BACKGROUND */}
        <div
          className={`mt-5 flex items-center gap-5 ${
            isEven ? "md:justify-end" : "md:justify-start"
          }`}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="text-xl text-[var(--color-heading)] transition-colors hover:text-[var(--color-accent)]"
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
              className="text-xl text-[var(--color-heading)] transition-colors hover:text-[var(--color-accent)]"
            >
              <FiExternalLink />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  // Driveora, Drive and Moon

  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(
    0,
    3,
  );

  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="mx-auto max-w-5xl lg:ml-[8%] lg:mr-0">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex items-center gap-4"
        >
          <h2 className="whitespace-nowrap text-xl font-bold text-[var(--color-heading)] sm:text-2xl">
            <span className="mr-2 font-mono text-base text-[var(--color-accent)]">
              04.
            </span>
            Some Things I've Built
          </h2>

          <div className="h-px w-full bg-[var(--color-border)]" />
        </motion.div>

        {/* FEATURED PROJECTS */}
        <div className="space-y-24 md:space-y-32">
          {featuredProjects.map((project, index) => (
            <FeaturedProject
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
