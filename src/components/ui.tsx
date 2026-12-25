"use client";

// Small building blocks shared by the sections.

import { motion } from "motion/react";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Slides its children in the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Section title with the "source file" it pretends to live in. */
export function SectionHeading({ file, title }: { file: string; title: string }) {
  return (
    <Reveal className="section-heading">
      <span className="file-path">{file}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Shows a short message above the dev toolbar (see DevTools.tsx). */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("toast", { detail: message }));
}
