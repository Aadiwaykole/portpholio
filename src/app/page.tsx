import { existsSync } from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Dsa } from "@/components/Dsa";
import { Education } from "@/components/Education";
import { Profiles } from "@/components/Profiles";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

// Checked when the site is built: resume buttons appear only once public/resume.pdf exists.
const resumeUrl = existsSync(path.join(process.cwd(), "public", "resume.pdf")) ? "/resume.pdf" : null;

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero resumeUrl={resumeUrl} />
        <About />
        <Skills />
        <Projects />
        <Dsa />
        <Education />
        <Profiles />
        <Resume resumeUrl={resumeUrl} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
