"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { consoleLines, projects, site } from "@/data/site";
import { Phone } from "./Phone";
import { ease } from "./ui";

export function Hero() {
  // The measurement under the name is real: it tracks the heading's width.
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = nameRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.getBoundingClientRect().width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <motion.p className="file-path" {...fadeUp(0.05)}>
            lib/main.dart
          </motion.p>

          {/* Each word slides up from behind a mask. */}
          <h1 ref={nameRef} aria-label={site.shortName} className="w" data-widget="Text">
            {site.shortName.split(" ").map((word, k) => (
              <span className="word-mask" key={k} aria-hidden="true">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + k * 0.1, ease }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="measure"
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
          >
            <span>width: {width.toFixed(1)}</span>
          </motion.div>

          <motion.p className="hero-role" {...fadeUp(0.75)}>
            {site.role} <span className="dim-text">/</span> {site.location}
          </motion.p>
          <motion.p className="hero-intro" {...fadeUp(0.85)}>
            {site.intro}
          </motion.p>

          <motion.div className="actions" {...fadeUp(0.95)}>
            <a className="btn btn-primary w" data-widget="FilledButton" href="#projects">
              View Projects
            </a>
            <a className="btn w" data-widget="OutlinedButton" href={site.resume} download>
              Download Resume
            </a>
          </motion.div>

          <Console />
        </div>

        <Launcher />
      </div>
    </section>
  );
}

/** Prints like `flutter run` starting an app. */
function Console() {
  const line = (i: number) => ({
    initial: { opacity: 0, x: -8 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.3, delay: 1.2 + i * 0.22 },
  });

  return (
    <div className="console w" data-widget="Console">
      <motion.p {...line(0)}>
        <span className="prompt">$</span> flutter run --release
      </motion.p>
      <motion.p className="dim-text" {...line(1)}>
        Launching lib/main.dart on your browser…
      </motion.p>
      {consoleLines.map((text, i) => (
        <motion.p key={text} {...line(i + 2)}>
          <span className="ok">✓</span> {text}
        </motion.p>
      ))}
      <motion.p className="console-keys dim-text" {...line(consoleLines.length + 3)}>
        Flutter run key commands.
        <br />
        <kbd>r</kbd> Hot reload. <kbd>p</kbd> Toggle debug paint. <kbd>P</kbd> Toggle performance overlay.
        <b className="caret" aria-hidden="true" />
      </motion.p>
    </div>
  );
}

/** A phone home screen whose icons are real links: projects, resume and contact. */
function Launcher() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });

  // The home screen shows the visitor's real date and time.
  const [date, setDate] = useState("");
  const [clock, setClock] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setDate(now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }));
      setClock(now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false }));
    };
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left) / box.width - 0.5);
    y.set((e.clientY - box.top) / box.height - 0.5);
  }

  const apps = [
    ...projects.map((p) => ({ label: p.name, glyph: p.short, href: `#project-${p.slug}`, external: false, download: false })),
    { label: "Resume", glyph: "CV", href: site.resume, external: false, download: true },
    { label: "Mail", glyph: "@", href: `mailto:${site.email}`, external: false, download: false },
    { label: "LinkedIn", glyph: "in", href: site.linkedin, external: true, download: false },
    { label: "GitHub", glyph: "</>", href: site.github, external: true, download: false },
  ];

  return (
    <motion.div
      className="launcher-wrap"
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4, ease }}
    >
      <motion.div style={{ rotateX, rotateY, transformPerspective: 1200 }}>
        <Phone>
          <div className="launcher">
            <p className="launcher-date">{date}</p>
            <p className="launcher-title" aria-hidden="true">
              {clock}
            </p>
            <ul className="app-grid">
              {apps.map((app, i) => (
                <motion.li
                  key={app.label}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20, delay: 1 + i * 0.07 }}
                >
                  <a
                    href={app.href}
                    download={app.download || undefined}
                    target={app.external ? "_blank" : undefined}
                    rel={app.external ? "noopener noreferrer" : undefined}
                  >
                    <span className={`app-icon ${i < projects.length ? "" : "app-icon-plain"}`} aria-hidden="true">
                      {app.glyph}
                    </span>
                    <span className="app-label">{app.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="launcher-hint">Tap an app to open it</p>
          </div>
        </Phone>
      </motion.div>
    </motion.div>
  );
}
