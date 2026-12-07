import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowLeft } from "react-icons/hi2";
import { PROJECTS } from "../constants/index";
import ProjectCard from "../components/ProjectCard";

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
            A collection of software projects I've built, contributed to, and
            explored across frontend development, full-stack engineering, and
            application development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Archives;
