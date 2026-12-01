"use client";

import About from "@/components/modules/about/about";
import AIExperience from "@/components/modules/ai-experience/ai-experience";
import ArchitectureMindset from "@/components/modules/architecture/architecture-mindset";
import Contact from "@/components/modules/contact/contact";
import Hero from "@/components/modules/hero/hero";
import Journey from "@/components/modules/journey/journey";
import PersonalProjects from "@/components/modules/personal-projects/personal-projects";
import Personality from "@/components/modules/personality/personality";
import ProjectsSection from "@/components/modules/projects/projects-section";
import Footer from "@/components/modules/site/footer";
import Navbar from "@/components/modules/site/navbar";
import ScrollProgress from "@/components/modules/site/scroll-progress";
import TechStack from "@/components/modules/tech-stack/tech-stack";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <ProjectsSection />
      <TechStack />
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
