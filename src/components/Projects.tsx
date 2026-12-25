"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/data/site";
import { Phone } from "./Phone";
import { Arrow, SectionHeading, ease } from "./ui";

/**
 * On wide screens a phone stays pinned on the right and "opens" whichever
 * project is in the middle of the screen. On small screens the phone is hidden.
 */
export function Projects() {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading file="lib/sections/projects.dart" title="Projects" />

        <div className="projects">
          <div className="project-list">
            {projects.map((project, i) => (
              <motion.article
                key={project.slug}
                id={`project-${project.slug}`}
                className={`project w ${i === active ? "is-active" : ""}`}
                data-widget="ProjectCard"
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
              >
                <p className="project-no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")} <span className="dim-text">/ {String(projects.length).padStart(2, "0")}</span>
                </p>
                <h3>{project.name}</h3>
                <p className="meta">
                  {project.role}
                  {project.status && <span className="status">{project.status}</span>}
                </p>

                <dl>
                  <dt>Problem</dt>
                  <dd>{project.problem}</dd>
                  <dt>Solution</dt>
                  <dd>{project.solution}</dd>
                </dl>

                <ul className="highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <ul className="tags">
                  {project.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>

                {project.link && (
                  <a className="text-link" href={project.link.href} target="_blank" rel="noopener noreferrer">
                    Open in {project.link.label}
                    <Arrow />
                  </a>
                )}
              </motion.article>
            ))}
          </div>

          <div className="project-phone" aria-hidden="true">
            <Phone>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  className="listing"
                  initial={{ x: 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -60, opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <p className="listing-bar">‹ Apps</p>
                  <div className="listing-head">
                    <motion.span
                      className="app-icon app-icon-lg"
                      initial={{ scale: 0.5, rotate: -12 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                    >
                      {current.short}
                    </motion.span>
                    <div>
                      <p className="listing-name">{current.name}</p>
                      <p className="listing-role">{current.role}</p>
                    </div>
                  </div>
                  {current.status && <p className="listing-status">● {current.status}</p>}
                  <p className="listing-label">Built with</p>
                  <ul className="listing-tools">
                    {current.tools.map((tool, i) => (
                      <motion.li
                        key={tool}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.05 }}
                      >
                        {tool}
                      </motion.li>
                    ))}
                  </ul>
                  {/* TODO: add real app screenshots here once you have them. */}
                  {current.link && <p className="listing-cta">Open in {current.link.label}</p>}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}
