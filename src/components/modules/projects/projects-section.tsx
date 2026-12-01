"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import React, { useState } from "react";

import { projects } from "@/content/portfolio-data";
import { fadeUp, viewport } from "@/lib/motion/variants";
import type { Project } from "@/types/content";

import ProjectCard from "./project-card";

const ProjectModal = dynamic(() => import("./project-modal"), { ssr: false });

const ProjectsSection = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <div id="work" className="w-full scroll-mt-20 px-[6%] py-24 sm:px-[12%]">
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-accent uppercase"
      >
        Featured work
      </motion.p>

      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="text-center text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        Systems I&apos;ve built
      </motion.h2>

      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mx-auto mt-5 mb-6 max-w-2xl text-center text-fg-muted"
      >
        Five backend systems, from compliance platforms to accounting integrations, presented as case studies
        since this is proprietary/client work.
      </motion.p>

      <div className="mx-auto max-w-6xl">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            total={projects.length}
            onOpen={setSelected}
          />
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default ProjectsSection;
