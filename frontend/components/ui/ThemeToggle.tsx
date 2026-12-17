"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Tooltip } from "./Tooltip";

const KEY = "dp_theme";
const wantsDark = () => {
  const saved = localStorage.getItem(KEY);
  return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
};

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    // Always print on a light page, then restore the chosen theme.
    const before = () => document.documentElement.classList.remove("dark");
    const after = () => document.documentElement.classList.toggle("dark", wantsDark());
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem(KEY, next ? "dark" : "light"); } catch { /* private mode */ }
  }

  return (
    <Tooltip label={dark ? "Light mode" : "Dark mode"}>
      <button aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggle}
        className="grid h-10 w-10 place-items-center rounded-full border border-navy/10 dark:border-white/10 bg-white dark:bg-night-card text-navy dark:text-slate-100 transition hover:border-brand/40 active:scale-95">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={dark ? "moon" : "sun"} initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.18 }}>
            {dark ? <Moon size={18} /> : <Sun size={18} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </Tooltip>
  );
}