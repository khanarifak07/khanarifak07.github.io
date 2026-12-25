import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { DevTools } from "@/components/DevTools";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Timeline } from "@/components/Timeline";
import { Contact } from "@/components/Contact";
import { site } from "@/data/site";

export default function Home() {
  return (
    <Providers>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="mono">Process finished with exit code 0</p>
        </div>
      </footer>
      <DevTools />
    </Providers>
  );
}
