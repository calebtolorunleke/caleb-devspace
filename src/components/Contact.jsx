import { CONTACT } from "../constants";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";

const Contact = () => {
  return (
    <section
      id="contact"
      className="border-t border-[var(--color-border)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-5 font-mono text-sm text-[var(--color-accent)]">
            07. What's Next?
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-heading)] sm:text-4xl md:text-5xl">
            Let's build something meaningful.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-text)] sm:text-base">
            I'm open to software engineering opportunities and collaborations
            where I can contribute to building thoughtful, scalable, and
            reliable software. If you have an opportunity or simply want to
            connect, I'd love to hear from you.
          </p>

          <a
            href={`mailto:${CONTACT.email}`}
            className="group mt-9 inline-flex items-center gap-2 rounded border border-[var(--color-accent)] px-6 py-3 font-mono text-xs text-[var(--color-accent)] transition duration-300 hover:bg-[var(--color-accent)]/10"
          >
            Get in touch
            <HiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>

          <div className="mt-12 flex items-center justify-center gap-7 font-mono text-xs text-[var(--color-muted)]">
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-accent)]"
            >
              GitHub
            </a>

            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--color-accent)]"
            >
              LinkedIn
            </a>
          </div>

          <div className="mt-16 space-y-2 text-xs text-[var(--color-muted)]">
            <p>{CONTACT.address}</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="transition-colors hover:text-[var(--color-accent)]"
            >
              {CONTACT.email}
            </a>
          </div>

          <p className="mt-12 font-mono text-[11px] text-[var(--color-muted)]">
            Designed & Built by Caleb Adebayo
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
