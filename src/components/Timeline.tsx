"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { timeline } from "@/data/site";
import { SectionHeading, ease } from "./ui";

/** Laid out like Flutter's Stepper widget. The connecting line fills as you scroll. */
export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="section">
      <div className="container split">
        <SectionHeading file="lib/sections/experience.dart" title="Experience & Education" />
        <div ref={ref} className="stepper w" data-widget="Stepper">
          <span className="stepper-rail" aria-hidden="true" />
          <motion.span className="stepper-line" style={{ scaleY }} aria-hidden="true" />
          <ol>
            {timeline.map((item, i) => (
              <motion.li
                key={item.when}
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease }}
              >
                <motion.span
                  className={`step-no ${i === 0 ? "is-current" : ""}`}
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                >
                  {timeline.length - i}
                </motion.span>
                <p className="when">{item.when}</p>
                <h3>{item.title}</h3>
                <p className="place">{item.place}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
