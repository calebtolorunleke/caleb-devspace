import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Home from "./pages/Home";
import Archives from "./components/Archives";
import Preloader from "./components/Preloader";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("isDark");

    if (savedTheme !== null) {
      return savedTheme === "true";
    }

    // Use the visitor's system preference on their first visit.
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [showPreloader, setShowPreloader] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [preloaderExiting, setPreloaderExiting] = useState(false);

  useEffect(() => {
    if (!showPreloader) return;

    const exitTimer = window.setTimeout(() => setPreloaderExiting(true), 600);

    const removeTimer = window.setTimeout(() => setShowPreloader(false), 750);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [showPreloader]);

  useEffect(() => {
    // Apply the selected theme to the entire document.
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light",
    );

    // Remember the visitor's preference.
    localStorage.setItem("isDark", JSON.stringify(isDark));
  }, [isDark]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {showPreloader && <Preloader isExiting={preloaderExiting} />}
      <div className="min-h-screen overflow-x-hidden bg-[var(--color-background)] text-[var(--color-text)] antialiased transition-colors duration-300">
        {/* BACKGROUND */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[var(--color-background)]" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-surface)_0%,transparent_65%)] opacity-30" />
        </div>

        {/* NAVBAR AND PAGE CONTENT */}
        <div className="container mx-auto px-8 pt-28">
          <Navbar isDark={isDark} setIsDark={setIsDark} />

          <Routes>
            <Route
              path="/"
              element={<Home isDark={isDark} setIsDark={setIsDark} />}
            />

            <Route
              path="/archives"
              element={<Archives isDark={isDark} setIsDark={setIsDark} />}
            />

            <Route
              path="/more-projects"
              element={<Projects isDark={isDark} setIsDark={setIsDark} />}
            />
          </Routes>
        </div>

        <Analytics />
      </div>
    </BrowserRouter>
  );
};

export default App;
