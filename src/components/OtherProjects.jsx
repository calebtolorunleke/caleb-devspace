import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PROJECTS } from "../constants/index";
import ProjectCard from "./ProjectCard";

const OtherProjects = () => {
  const otherProjects = PROJECTS.filter((project) => !project.featured).slice(
    0,
    3,
  );

  return (
    <section className="pb-20 md:pb-24">
      <div className="mx-auto max-w-5xl lg:ml-[8%] lg:mr-0">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center text-xl font-bold text-[var(--color-heading)] sm:text-2xl"
        >
          Other Noteworthy Projects
        </motion.h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/archives"
            className="inline-flex items-center rounded border border-[var(--color-accent)] px-6 py-3 font-mono text-xs text-[var(--color-accent)] transition-colors duration-300 hover:bg-[var(--color-accent)]/10"
          >
            Show More
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OtherProjects;
