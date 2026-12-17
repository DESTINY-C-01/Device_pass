"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  return (
    <motion.header initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 border-b border-navy/5 dark:border-white/10 bg-surface/80 dark:bg-night/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="flex items-center gap-4 text-sm font-medium text-navy/70 dark:text-slate-300">
        <ThemeToggle />
          <Link href="/login" className="hover:text-brand">Log in</Link>
          <Link href="/login" className="hover:text-brand">Log in</Link>
          <ButtonLink href="/login">Get started</ButtonLink>
        </nav>
      </div>
    </motion.header>
  );
}
