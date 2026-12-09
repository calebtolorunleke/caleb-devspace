import { FiFolder, FiGithub, FiExternalLink } from "react-icons/fi";

const ProjectCard = ({ project }) => {
  return (
    <article className="group flex h-full flex-col rounded-md border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:shadow-lg">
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

      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
        {project.status}
      </p>

      <h3 className="mb-3 text-lg font-semibold text-[var(--color-heading)] transition-colors group-hover:text-[var(--color-accent)]">
        {project.title.split(" — ")[0]}
      </h3>

      <p className="mb-6 flex-grow text-sm leading-relaxed text-[var(--color-text)]">
        {project.description}
      </p>

      <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-2 font-mono text-[11px] text-[var(--color-muted)]">
        {project.technologies.slice(0, 5).map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </article>
  );
};

export default ProjectCard;
