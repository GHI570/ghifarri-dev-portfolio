import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectTitleWithLogo } from "@/components/brand/ProductLogos";

function StatusBadge({ status }: { status: Project["status"] }) {
  const isLive = status === "Production" || status === "MVP";
  return (
    <span
      className={`inline-flex items-center rounded-lg border border-border px-3 py-1 text-xs font-semibold leading-4 ${
        isLive
          ? "bg-primary-soft text-primary"
          : "bg-surface-muted text-ink"
      }`}
    >
      {status}
    </span>
  );
}

export function ComicInkVisualStage() {
  return (
    <div className="flex h-[220px] w-full items-center justify-center gap-4 overflow-hidden rounded-2xl bg-ink p-4 sm:h-[312px] sm:p-5">
      <div className="relative h-full w-[112px] shrink-0 overflow-hidden rounded-xl border border-border-on-dark bg-primary sm:w-[152px]">
        <Image
          src="/images/projects/comic-ink/lusail.png"
          alt="Sapuangin ITS documentary frame rendered by Comic-Ink 3D Engine"
          fill
          sizes="152px"
          className="object-cover"
        />
      </div>
      <div className="relative h-full w-[112px] shrink-0 overflow-hidden rounded-xl border border-border-on-dark bg-primary sm:w-[152px]">
        <Image
          src="/images/projects/comic-ink/evo5.png"
          alt="Evo 5 efficiency comparison frame rendered by Comic-Ink 3D Engine"
          fill
          sizes="152px"
          className="object-cover"
        />
      </div>
      <div className="hidden min-w-0 flex-1 flex-col gap-2 sm:flex">
        <p className="text-lg font-semibold leading-6 text-ink-on-dark">
          4-Pass WebGL
          <br />
          Pipeline
        </p>
        <p className="text-xs leading-[18px] text-ink-on-dark-muted">
          Sapuangin ITS, Orion Racing, HydroTeam, TU Munich, ETH Zurich
        </p>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col justify-between gap-5 rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-primary/30"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold leading-4 text-primary">
            {project.category}
          </span>
          <StatusBadge status={project.status} />
        </div>

        {project.visualKind === "comic" ? (
          <div className="transition-transform duration-300 group-hover:scale-[1.01]">
            <ComicInkVisualStage />
          </div>
        ) : (
          <div className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted sm:h-[312px]">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, 540px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        )}

        <div className="flex flex-col gap-2 pt-1">
          <ProjectTitleWithLogo
            logoKind={project.logoKind}
            title={project.title}
            size="card"
          />
          <p className="text-sm leading-[22px] text-ink-muted">
            {project.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-lg bg-surface-muted px-3 py-1 text-xs leading-4 text-ink"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="text-sm font-semibold leading-5 text-primary group-hover:underline">
          Read Case Study
        </span>
      </div>
    </Link>
  );
}
