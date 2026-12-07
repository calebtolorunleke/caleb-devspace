import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "REST APIs",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "Azure",
      "Docker",
      "Terraform",
      "Git",
      "GitHub Actions",
      "Jenkins",
    ],
  },
  {
    title: "Reliability & Observability",
    skills: [
      "Dynatrace",
      "Grafana",
      "Monitoring",
      "Incident Management",
      "Automation",
      "PowerShell",
    ],
  },
];

const Technologies = () => {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="mx-auto max-w-4xl lg:ml-[8%] lg:mr-0">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center gap-4"
        >
          <h2 className="whitespace-nowrap text-xl font-semibold tracking-tight text-[var(--color-heading)] sm:text-2xl">
            <span className="mr-2 font-mono text-sm font-normal text-[var(--color-accent)]">
              05.
            </span>
            Technical Skills
          </h2>

          <div className="h-px w-full max-w-xs bg-[var(--color-border)]" />
        </motion.div>

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3 className="mb-4 font-mono text-xs tracking-wide text-[var(--color-accent)]">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 font-mono text-xs text-[var(--color-text)] transition-colors duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
