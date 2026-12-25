"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";
import { ease } from "./ui";

/**
 * Footer with the name set as wide as the page. Each letter rises from behind
 * a mask when the footer scrolls into view (and again every time it returns),
 * and the whole line drifts up slightly as you reach the bottom.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["18%", "0%"]);

  const letters = site.shortName.toUpperCase().split("");

  return (
    <footer ref={ref} className="site-footer">
      <div className="container">
        <motion.p
          className="big-name w"
          data-widget="Text"
          aria-hidden="true"
          style={{ y }}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.5 }}
          variants={{ show: { transition: { staggerChildren: 0.055 } } }}
        >
          {letters.map((letter, i) =>
            letter === " " ? (
              <span key={i} className="big-space" />
            ) : (
              <span key={i} className="big-mask">
                <motion.span
                  className="big-letter"
                  variants={{
                    hidden: { y: "105%", rotate: 8 },
                    show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease } },
                  }}
                  whileHover={{ y: "-7%", transition: { duration: 0.2 } }}
                >
                  {letter}
                </motion.span>
              </span>
            ),
          )}
        </motion.p>

        <div className="footer-row">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="mono">Process finished with exit code 0</p>
        </div>
      </div>
    </footer>
  );
}
