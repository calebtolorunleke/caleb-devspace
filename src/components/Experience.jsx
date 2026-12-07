
import { useState } from "react";
import { EXPERIENCES } from "../constants";
import { motion, AnimatePresence } from "framer-motion";

const Experience = () => {
  const [activeExperience, setActiveExperience] = useState(0);

  const experience = EXPERIENCES[activeExperience];

  return (
    <section id="experience" className="py-20 md:py-24">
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
              03.
            </span>
            Where I've Worked
          </h2>

          <div className="h-px w-full max-w-xs bg-[var(--color-border)]" />
        </motion.div>

        {/* EXPERIENCE TABS AND CONTENT */}
        <div className="grid gap-8 md:grid-cols-[180px_1fr] md:gap-10">
          {/* COMPANY NAVIGATION */}
          <div
            role="tablist"
            aria-label="Companies I've worked with"
            className="flex overflow-x-auto border-b border-[var(--color-border)] md:block md:overflow-visible md:border-b-0 md:border-l"
          >
            {EXPERIENCES.map((item, index) => (
              <button
                key={item.company}
                id={`experience-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeExperience === index}
                aria-controls={`experience-panel-${index}`}
                onClick={() => setActiveExperience(index)}
                className={`relative shrink-0 whitespace-nowrap px-4 py-3 text-left font-mono text-xs transition-colors duration-200 md:w-full md:border-b-0 md:px-5 md:py-3 ${
                  activeExperience === index
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-heading)]"
                }`}
              >
                {item.company}

                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full bg-[var(--color-accent)] transition-transform duration-200 md:bottom-0 md:left-0 md:h-full md:w-0.5 ${
                    activeExperience === index
                      ? "scale-100"
                      : "scale-0"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* SELECTED EXPERIENCE */}
          <div className="min-h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperience}
                id={`experience-panel-${activeExperience}`}
                role="tabpanel"
                aria-labelledby={`experience-tab-${activeExperience}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="text-lg font-semibold leading-snug text-[var(--color-heading)] sm:text-xl">
                  {experience.role}{" "}
                  <span className="text-[var(--color-accent)]">
                    @ {experience.company}
                  </span>
                </h3>

                <p className="mt-2 font-mono text-xs text-[var(--color-muted)]">
                  {experience.year}
                </p>

                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {experience.location}
                </p>

                <ul className="mt-6 space-y-4">
                  {experience.description.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text)]"
                    >
                      <span className="mt-1 shrink-0 text-[var(--color-accent)]">
                        ▹
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] text-[var(--color-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
