"use client";

import { site } from "@/data/site";
import { Arrow, Reveal, SectionHeading, toast } from "./ui";

export function Contact() {
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      toast("Email copied to clipboard.");
    } catch {
      toast("Could not copy. Use the email link instead.");
    }
  }

  const links = [
    { label: "LinkedIn", text: site.linkedin.replace("https://www.", ""), href: site.linkedin },
    { label: "GitHub", text: site.github.replace("https://", ""), href: site.github },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading file="lib/sections/contact.dart" title="Get in touch" />

        <Reveal>
          <div className="contact w" data-widget="Column">
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <div className="actions">
              <a className="btn btn-primary" href={`mailto:${site.email}`}>
                Send an email
              </a>
              <button type="button" className="btn" onClick={copyEmail}>
                Copy address
              </button>
            </div>

            <ul className="contact-links">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <span className="contact-label">{link.label}</span>
                    <span className="contact-url">{link.text}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
