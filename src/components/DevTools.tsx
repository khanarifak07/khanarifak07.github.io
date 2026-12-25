"use client";

// The floating toolbar at the bottom of the page, modelled on the commands
// `flutter run` offers in a terminal:
//   r  hot reload               -> switches light / dark theme
//   p  toggle debug paint       -> outlines every "widget" on the page
//   P  toggle performance overlay -> live frame-time graph

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function DevTools() {
  const [debug, setDebug] = useState(false);
  const [perf, setPerf] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [sweep, setSweep] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  const say = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(null), 2600);
  }, []);

  const hotReload = useCallback(() => {
    const started = performance.now();
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private browsing */
    }
    setSweep((n) => n + 1);
    // Report how long the repaint really took.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const ms = Math.max(1, Math.round(performance.now() - started));
        say(`Reloaded 1 of 1 libraries in ${ms}ms.`);
      }),
    );
  }, [say]);

  const toggleDebug = useCallback(() => {
    const root = document.documentElement;
    const on = root.dataset.debug === undefined;
    if (on) root.dataset.debug = "";
    else delete root.dataset.debug;
    setDebug(on);
    say(on ? "Debug paint on." : "Debug paint off.");
  }, [say]);

  const togglePerf = useCallback(() => {
    setPerf((on) => !on);
    say(perf ? "Performance overlay off." : "Performance overlay on.");
  }, [perf, say]);

  // Keyboard shortcuts, the same letters `flutter run` uses.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "r") hotReload();
      else if (e.key === "p") toggleDebug();
      else if (e.key === "P") togglePerf();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotReload, toggleDebug, togglePerf]);

  // Other components can show a message with toast() from ui.tsx.
  useEffect(() => {
    const onToast = (e: Event) => say((e as CustomEvent<string>).detail);
    window.addEventListener("toast", onToast);
    return () => window.removeEventListener("toast", onToast);
  }, [say]);

  return (
    <>
      {/* A line sweeps down the page on every hot reload. */}
      <AnimatePresence>
        {sweep > 0 && (
          <motion.div
            key={sweep}
            className="reload-sweep"
            aria-hidden="true"
            initial={{ y: "-10vh", opacity: 1 }}
            animate={{ y: "110vh", opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeIn" }}
          />
        )}
      </AnimatePresence>

      {debug && (
        <div className="debug-banner" aria-hidden="true">
          DEBUG
        </div>
      )}

      {perf && <PerfOverlay />}

      <div className="dock-wrap">
        <AnimatePresence>
          {message && (
            <motion.p
              key={message}
              className="dock-toast"
              role="status"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div
          className="dock"
          role="toolbar"
          aria-label="Developer tools"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <button type="button" onClick={hotReload} aria-label="Hot reload: switch between light and dark theme">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor" />
            </svg>
            <span>Hot reload</span>
            <kbd>r</kbd>
          </button>
          <button type="button" onClick={toggleDebug} aria-pressed={debug} aria-label="Toggle debug paint">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M4 4h16v16H4zM4 10h16M10 10v10" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>Debug paint</span>
            <kbd>p</kbd>
          </button>
          <button type="button" onClick={togglePerf} aria-pressed={perf} aria-label="Toggle performance overlay">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Performance</span>
            <kbd>P</kbd>
          </button>
        </motion.div>
      </div>
    </>
  );
}

/** A live graph of how long each frame takes, like Flutter's performance overlay. */
function PerfOverlay() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [label, setLabel] = useState("measuring…");

  useEffect(() => {
    const frames: number[] = [];
    let last = performance.now();
    let lastLabel = last;
    let raf = 0;

    function tick(now: number) {
      frames.push(now - last);
      last = now;
      if (frames.length > 60) frames.shift();

      const el = canvas.current;
      const ctx = el?.getContext("2d");
      if (el && ctx) {
        const styles = getComputedStyle(document.documentElement);
        const w = el.width;
        const h = el.height;
        const scale = h / 34; // the graph is 34ms tall
        ctx.clearRect(0, 0, w, h);
        frames.forEach((ms, i) => {
          const barHeight = Math.min(h, ms * scale);
          ctx.fillStyle = ms > 17.5 ? "#e53935" : styles.getPropertyValue("--accent");
          ctx.fillRect(i * (w / 60), h - barHeight, w / 60 - 1, barHeight);
        });
        // The 16.7ms budget for 60 frames per second.
        ctx.fillStyle = styles.getPropertyValue("--muted");
        ctx.fillRect(0, h - 16.7 * scale, w, 1);
      }

      if (now - lastLabel > 500) {
        lastLabel = now;
        const avg = frames.reduce((a, b) => a + b, 0) / frames.length;
        setLabel(`${avg.toFixed(1)} ms/frame · ${Math.round(1000 / avg)} fps`);
      }
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="perf" aria-hidden="true">
      <div className="perf-head">
        <span>UI</span>
        <span>{label}</span>
      </div>
      <canvas ref={canvas} width={240} height={56} />
    </div>
  );
}
