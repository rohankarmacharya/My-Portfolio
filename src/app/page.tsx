"use client";

import Navbar from "@/components/modules/site/navbar";
import ScrollProgress from "@/components/modules/site/scroll-progress";
import Hero from "@/components/modules/hero/hero";
import About from "@/components/modules/about/about";
import TechStack from "@/components/modules/tech-stack/tech-stack";
import ProjectsSection from "@/components/modules/projects/projects-section";
import ArchitectureMindset from "@/components/modules/architecture/architecture-mindset";
import AIExperience from "@/components/modules/ai-experience/ai-experience";
import Journey from "@/components/modules/journey/journey";
import PersonalProjects from "@/components/modules/personal-projects/personal-projects";
import Personality from "@/components/modules/personality/personality";
import Contact from "@/components/modules/contact/contact";
import Footer from "@/components/modules/site/footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <ProjectsSection />
      <ArchitectureMindset />
      <AIExperience />
      <Journey />
      <PersonalProjects />
      <Personality />
      <Contact />
      <Footer />
    </>
  );
}
