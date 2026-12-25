"use client";

import { motion } from "motion/react";
import { site, skills } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

/** Skills written out as a YAML file, the way a Flutter project lists its dependencies. */
export function Skills() {
  let n = 0;
  const lineNo = () => <span className="ln" aria-hidden="true">{String(++n).padStart(2, "0")}</span>;
  const row = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <section id="skills" className="section">
      <div className="container split">
        <SectionHeading file="pubspec.yaml" title="Skills" />

        <Reveal>
          <div className="file w" data-widget="ListView">
            <div className="file-tab">
              <span className="file-tab-name">pubspec.yaml</span>
            </div>

            <motion.div
              className="yaml"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{ show: { transition: { staggerChildren: 0.035 } } }}
            >
              <motion.p variants={row}>
                {lineNo()}
                <span className="y-key">name</span>: arif_khan
              </motion.p>
              <motion.p variants={row}>
                {lineNo()}
                <span className="y-key">description</span>: {site.role}
              </motion.p>
              <motion.p variants={row}>{lineNo()}</motion.p>
              <motion.p variants={row}>
                {lineNo()}
                <span className="y-key">skills</span>:
              </motion.p>

              {skills.map((group) => (
                <div key={group.title} role="group" aria-label={group.title.replaceAll("_", " ")}>
                  <motion.p variants={row}>
                    {lineNo()}
                    {"  "}
                    <span className="y-key">{group.title}</span>:
                  </motion.p>
                  {group.items.map((item) => (
                    <motion.p variants={row} key={item} className="y-item">
                      {lineNo()}
                      {"    "}
                      <span className="dim-text">-</span> <span className="y-val">{item}</span>
                    </motion.p>
                  ))}
                </div>
              ))}
            </motion.div>

            <div className="file-term" aria-hidden="true">
              <p>
                <span className="prompt">$</span> flutter pub get
              </p>
              <p>
                <span className="ok">✓</span> Got dependencies!
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
