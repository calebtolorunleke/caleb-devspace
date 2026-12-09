import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiX, HiOutlineDocumentText } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const navLinks = [
  { id: "about-me", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Background" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ isDark, setIsDark }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname]);

  const toggleTheme = () => {
    setIsDark((previous) => !previous);
  };

  const linkStyle = (id) =>
    `relative font-mono text-xs tracking-wide transition-colors duration-300 ${
      activeSection === id
        ? "text-[var(--color-accent)]"
        : "text-[var(--color-text)] hover:text-[var(--color-accent)]"
    }`;

  const isHome = location.pathname === "/";

  return (
    <>
      {/* MAIN NAVIGATION */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-border)]/60 bg-[var(--color-background)]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
          {/* LOGO */}
          <a
            href="/"
            aria-label="Caleb Adebayo home"
            className="inline-flex items-center gap-0"
          >
            <img
              src={
                isDark ? "/logo/ca-logo-white.png" : "/logo/ca-logo-dark.png"
              }
              alt=""
              className="h-12 w-12 object-contain"
            />
            <span className="-ml-3 -mt-0.5 text-3xl font-bold leading-none text-[var(--color-accent)]">
              .
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-7 lg:flex">
            {isHome &&
              navLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={`/#${link.id}`}
                  className={linkStyle(link.id)}
                >
                  <span className="mr-1 text-[var(--color-accent)]">
                    0{index + 1}.
                  </span>
                  {link.label}
                </a>
              ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-5 lg:flex">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="text-xl text-[var(--color-muted)] transition hover:text-[var(--color-accent)]"
            >
              {isDark ? <MdLightMode /> : <MdDarkMode />}
            </button>

            <a
              href="/Caleb_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[var(--color-accent)] px-4 py-2 font-mono text-xs text-[var(--color-accent)] transition hover:bg-[var(--color-accent)]/10"
            >
              Resume
            </a>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-12 w-12 items-center justify-center text-2xl text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              {isDark ? <MdLightMode /> : <MdDarkMode />}
            </button>

            <button
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              className="flex h-12 w-12 items-center justify-center text-3xl text-[var(--color-accent)] transition-colors"
            >
              {isOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)] xl:hidden"
            >
              <div className="flex flex-col items-center gap-7 px-6 py-10">
                {isHome &&
                  navLinks.map((link, index) => (
                    <a
                      key={link.id}
                      href={`/#${link.id}`}
                      onClick={() => setIsOpen(false)}
                      className={linkStyle(link.id)}
                    >
                      <span className="mr-2 text-[var(--color-accent)]">
                        0{index + 1}.
                      </span>
                      {link.label}
                    </a>
                  ))}

                <a
                  href="/Caleb_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded border border-[var(--color-accent)] px-5 py-3 font-mono text-xs text-[var(--color-accent)]"
                >
                  <HiOutlineDocumentText />
                  Resume
                </a>

                <div className="flex gap-7 pt-2 text-xl text-[var(--color-muted)]">
                  <a
                    href="https://github.com/calebtolorunleke"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/calebtol/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* LEFT SOCIAL RAIL */}
      <div className="fixed bottom-0 left-8 z-40 hidden flex-col items-center gap-6 lg:flex">
        <a
          href="https://github.com/calebtolorunleke"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-xl text-[var(--color-muted)] transition hover:-translate-y-1 hover:text-[var(--color-accent)]"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/calebtol/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-xl text-[var(--color-muted)] transition hover:-translate-y-1 hover:text-[var(--color-accent)]"
        >
          <FaLinkedin />
        </a>

        <div className="h-24 w-px bg-[var(--color-muted)]/50" />
      </div>

      {/* RIGHT EMAIL RAIL */}
      <div className="fixed bottom-0 right-8 z-40 hidden flex-col items-center gap-6 lg:flex">
        <a
          href="mailto:calebtolorunleke@yahoo.com"
          className="font-mono text-xs tracking-widest text-[var(--color-muted)] transition hover:-translate-y-1 hover:text-[var(--color-accent)]"
          style={{ writingMode: "vertical-rl" }}
        >
          calebtolorunleke@yahoo.com
        </a>

        <div className="h-24 w-px bg-[var(--color-muted)]/50" />
      </div>
    </>
  );
};

export default Navbar;
