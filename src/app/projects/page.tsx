import type { Metadata } from "next";
import { getAllProjects } from "@/content/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Four end-to-end projects spanning multi-tenant SaaS, lean web MVPs, product discovery prototypes, and 3D animation engines.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-4 pt-12 sm:px-6 lg:px-0 lg:pt-16">
      <div className="max-w-[680px] space-y-4">
        <p className="text-sm font-semibold leading-5 text-primary">
          Portfolio
        </p>
        <h1 className="text-[36px] leading-[44px] sm:text-[56px] sm:leading-[64px] font-semibold tracking-[-0.02em] text-ink">
          Selected projects
        </h1>
        <p className="text-base leading-7 text-ink-muted sm:text-lg">
          Each project is labeled honestly by delivery stage: Production, MVP, Prototype, or rendered film pipeline.
        </p>
      </div>

      <ProjectGrid
        projects={projects}
        overline="All Case Studies"
        heading="Filter by discipline"
      />
    </div>
  );
}
