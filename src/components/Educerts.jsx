import { motion } from "framer-motion";
import { education, certifications } from "../constants/index";

const Educerts = () => {
  return (
    <section id="education" className="py-20 md:py-24">
      <div className="mx-auto max-w-4xl lg:ml-[8%] lg:mr-0">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex items-center gap-4"
        >
          <h2 className="whitespace-nowrap text-xl font-semibold tracking-tight text-[var(--color-heading)] sm:text-2xl">
            <span className="mr-2 font-mono text-sm font-normal text-[var(--color-accent)]">
              06.
            </span>
            Education & Certifications
          </h2>

          <div className="h-px w-full max-w-xs bg-[var(--color-border)]" />
        </motion.div>

        <div className="grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-7 font-mono text-xs tracking-wide text-[var(--color-accent)]">
              EDUCATION
            </h3>

            <div className="space-y-7">
              {education.map((edu, index) => (
                <div
                  key={edu.school}
                  className="border-l border-[var(--color-border)] pl-5"
                >
                  <h4 className="font-semibold text-[var(--color-heading)]">
                    {edu.school}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]">
                    {edu.degree}
                  </p>

                  <p className="mt-2 font-mono text-xs text-[var(--color-muted)]">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="mb-7 font-mono text-xs tracking-wide text-[var(--color-accent)]">
              CERTIFICATIONS
            </h3>

            <div className="space-y-5">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="border-b border-[var(--color-border)] pb-5 last:border-b-0"
                >
                  <h4 className="text-sm font-medium leading-relaxed text-[var(--color-heading)]">
                    {cert.title}
                  </h4>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[var(--color-muted)]">
                      {cert.issuer}
                    </p>

                    <span className="font-mono text-xs text-[var(--color-muted)]">
                      {cert.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Educerts;
