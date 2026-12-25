"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { about } from "@/data/site";
import { SectionHeading } from "./ui";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** The text "types in": it brightens word by word as it is scrolled through. */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });

  const total = about.reduce((n, p) => n + p.split(" ").length, 0);
  let count = 0;

  return (
    <section id="about" className="section">
      <div className="container split">
        <SectionHeading file="lib/sections/about.dart" title="About" />
        <div ref={ref} className="about-text w" data-widget="RichText">
          {about.map((paragraph, p) => (
            <p key={p}>
              {paragraph.split(" ").map((word, w) => {
                const start = count / total;
                count += 1;
                return (
                  <Word key={w} progress={scrollYProgress} range={[start, Math.min(1, start + 6 / total)]}>
                    {word}
                  </Word>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
