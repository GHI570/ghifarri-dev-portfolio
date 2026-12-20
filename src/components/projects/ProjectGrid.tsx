"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project, ProjectFilterKey } from "@/types/project";
import { PROJECT_FILTERS } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectGrid({
  projects,
  heading = "Four projects, built end to end",
  overline = "Selected Work",
}: {
  projects: Project[];
  heading?: string;
  overline?: string;
}) {
  const [active, setActive] = useState<ProjectFilterKey>("All");
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.filterKey === active);

  return (
    <section id="work" className="w-full space-y-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold leading-4 text-primary">
            {overline}
          </p>
          <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
            {heading}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {PROJECT_FILTERS.map((key) => {
            const isActive = key === active;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(key)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-xs leading-4 transition-colors ${
                  isActive
                    ? "bg-primary font-semibold text-ink-on-dark"
                    : "border border-border bg-surface font-normal text-ink-muted hover:text-ink"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout={!prefersReducedMotion} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
