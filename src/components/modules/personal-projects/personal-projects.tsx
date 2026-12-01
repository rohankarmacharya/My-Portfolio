import { motion } from "motion/react";
import React from "react";

import BarcodeVisual from "@/components/modules/personal-projects/visuals/barcode-visual";
import BodhyaVisual from "@/components/modules/personal-projects/visuals/bodhya-visual";
import DigitalYatraVisual from "@/components/modules/personal-projects/visuals/digital-yatra-visual";
import SujhavMitraVisual from "@/components/modules/personal-projects/visuals/sujhav-mitra-visual";
import VisualFrame from "@/components/shared/visual-frame";
import { personalProjects } from "@/content/portfolio-data";
import { fadeUp, stagger, viewport } from "@/lib/motion/variants";

const VISUALS = {
  bodhya: BodhyaVisual,
  sujhavmitra: SujhavMitraVisual,
  barcode: BarcodeVisual,
  yatra: DigitalYatraVisual,
};

const PersonalProjects = () => {
  return (
    <div id="personal" className="w-full scroll-mt-20 px-[6%] py-20 sm:px-[12%]">
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mb-2 text-center font-mono text-sm tracking-[0.2em] text-fg-muted uppercase"
      >
        Independent work
      </motion.p>

      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mb-3 text-center text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Personal projects
      </motion.h2>

      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={fadeUp}
        className="mx-auto mb-12 max-w-xl text-center text-sm text-fg-muted"
      >
        Unlike the case studies above, these were built on my own time and are public: the links go straight
        to the repos.
      </motion.p>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={stagger(0.1)}
        className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2"
      >
        {personalProjects.map((project) => {
          const Visual = VISUALS[project.visual];
          return (
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              whileHover={{ y: -4 }}
              key={project.slug}
              className="group glass-panel flex flex-col gap-4 rounded-2xl p-5 transition-colors duration-300 hover:border-accent/50"
            >
              {Visual && (
                <VisualFrame aspect="aspect-[16/9]">
                  <Visual />
                </VisualFrame>
              )}

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <h3 className="font-semibold transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 shrink-0 fill-current text-fg-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-fg-muted">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          );
        })}
      </motion.div>
    </div>
  );
};

export default PersonalProjects;
