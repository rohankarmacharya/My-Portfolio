import { motion } from "motion/react";
import React from "react";
import type { ComponentType } from "react";

import AatmaVedaVisual from "@/components/modules/projects/visuals/aatma-veda-visual";
import GrcVisual from "@/components/modules/projects/visuals/grc-visual";
import RbCommerceVisual from "@/components/modules/projects/visuals/rb-commerce-visual";
import SchoolErpVisual from "@/components/modules/projects/visuals/school-erp-visual";
import TiggVisual from "@/components/modules/projects/visuals/tigg-visual";
import VisualFrame from "@/components/shared/visual-frame";
import { fadeUp, stagger, viewport } from "@/lib/motion/variants";
import type { Project, ProjectVisualKey } from "@/types/content";

const VISUALS: Record<ProjectVisualKey, ComponentType> = {
  grc: GrcVisual,
  "school-erp": SchoolErpVisual,
  tigg: TiggVisual,
  rbcommerce: RbCommerceVisual,
  aatmaveda: AatmaVedaVisual,
};

export type ProjectCardProps = {
  project: Project;
  index: number;
  total: number;
  onOpen: (project: Project) => void;
};

const ProjectCard = ({ project, index, total, onOpen }: ProjectCardProps) => {
  const Visual = VISUALS[project.visual];
  const reversed = index % 2 === 1;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={stagger(0.1)}
      className={`flex flex-col ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-10 border-b border-border py-14 last:border-b-0 lg:gap-16`}
    >
      <motion.div variants={fadeUp} className="w-full shrink-0 lg:w-2/5">
        {Visual && (
          <VisualFrame>
            <Visual />
          </VisualFrame>
        )}
      </motion.div>

      <motion.div variants={fadeUp} className="w-full lg:w-3/5">
        <span className="font-mono text-xs text-fg-muted">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <h3 className="mt-2 mb-3 text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
        <p className="mb-5 max-w-xl leading-relaxed text-fg-muted">{project.thesis}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.highlights.slice(0, 5).map((h) => (
            <span key={h} className="rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted">
              {h}
            </span>
          ))}
        </div>

        <button
          onClick={() => onOpen(project)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent transition-all duration-300 hover:gap-3"
        >
          View case study
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path
              d="M4 12h14m0 0-6-6m6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
