import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Activities from "@/components/Activities";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Activities />
      <Contact />
      <footer className="px-6 py-8 text-center font-mono text-xs text-[var(--text-soft)]">
        © {new Date().getFullYear()} — Web Portfolio for Cooperative Education Application
      </footer>
    </main>
  );
}
