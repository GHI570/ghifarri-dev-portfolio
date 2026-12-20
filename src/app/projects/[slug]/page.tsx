import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  getAllProjects,
  getNextProject,
  getProjectBySlug,
} from "@/content/projects";
import { ProjectTitleWithLogo } from "@/components/brand/ProductLogos";
import { ComicInkVisualStage } from "@/components/projects/ProjectCard";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} | GHIFARRI DEV`,
      description: project.subtitle,
      images: [{ url: project.coverImage, alt: project.coverAlt }],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const isComic = project.visualKind === "comic";

  return (
    <article className="mx-auto flex w-full max-w-[1080px] flex-col gap-12 px-4 pt-10 sm:px-6 lg:px-0 lg:pt-14">
      {/* Header */}
      <header className="space-y-5">
        <nav aria-label="Breadcrumb" className="text-xs leading-4 text-ink-muted">
          <Link href="/projects" className="hover:text-primary">
            Projects
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{project.title}</span>
          <span className="mx-2">/</span>
          <span>{project.status}</span>
        </nav>

        <ProjectTitleWithLogo
          logoKind={project.logoKind}
          title={project.title}
          size="hero"
        />

        <p className="max-w-[760px] text-base leading-7 text-ink-muted sm:text-lg">
          {project.subtitle}
        </p>

        <div className="grid grid-cols-1 gap-6 rounded-[20px] border border-border bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold leading-4 text-primary">Role</p>
            <p className="text-sm font-semibold leading-5 text-ink">
              {project.role}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold leading-4 text-primary">Stack</p>
            <p className="text-sm font-semibold leading-5 text-ink">
              {project.stackSummary}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold leading-4 text-primary">
              Verification
            </p>
            <p className="text-sm font-semibold leading-5 text-ink">
              {project.verificationSummary}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold leading-4 text-primary">
              Status
            </p>
            <p className="text-sm font-semibold leading-5 text-ink">
              {project.status}
            </p>
          </div>
        </div>

        {project.links?.figma && (
          <div className="pt-1">
            <a
              href={project.links.figma}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-surface-muted"
            >
              <span>Open Figma Prototype</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      {/* Hero Visual */}
      <figure className="space-y-3 rounded-3xl border border-border bg-surface p-4">
        {isComic ? (
          <ComicInkVisualStage />
        ) : (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              priority
              sizes="(max-width: 1080px) 100vw, 1048px"
              className="object-cover object-top"
            />
          </div>
        )}
        <figcaption className="px-1 text-sm leading-5 text-ink-muted">
          {project.heroCaption}
        </figcaption>
      </figure>

      {/* Problem vs Solution */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch">
        <div className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-xs font-semibold leading-4 text-primary">
            The Problem
          </p>
          <h2 className="text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
            {project.problemTitle}
          </h2>
          <ul className="space-y-4">
            {project.problemPoints.map((point) => (
              <li
                key={point}
                className="text-sm leading-[22px] text-ink-muted"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 rounded-3xl bg-primary p-6 text-ink-on-dark sm:p-8">
          <p className="text-xs font-semibold leading-4 text-ink-on-dark-muted">
            The Solution
          </p>
          <h2 className="text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink-on-dark">
            {project.solutionTitle}
          </h2>
          <ul className="space-y-4">
            {project.solutionPoints.map((point) => (
              <li
                key={point}
                className="text-sm leading-[22px] text-ink-on-dark-muted"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Architecture & Key Numbers */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
          <p className="text-xs font-semibold leading-4 text-primary">
            {project.architectureSubtitle}
          </p>
          <h2 className="text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
            {project.architectureTitle}
          </h2>
          <p className="text-sm leading-[22px] text-ink-muted">
            {project.architectureDescription}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.modules.map((mod) => (
              <span
                key={mod}
                className="inline-flex items-center rounded-lg bg-primary-soft px-3 py-1 text-xs font-semibold leading-4 text-primary"
              >
                {mod}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-5">
          <p className="text-xs font-semibold leading-4 text-primary">
            Key Numbers
          </p>
          <div className="flex flex-col gap-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center gap-4 rounded-2xl border border-border bg-bg p-4"
              >
                <span className="text-[32px] font-semibold leading-[40px] tracking-[-0.02em] text-primary">
                  {metric.value}
                </span>
                <span className="text-xs leading-4 text-ink-muted">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold leading-4 text-primary">
            Interface Gallery
          </p>
          <h2 className="text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
            Screens and artifacts
          </h2>
        </div>

        <div
          className={
            isComic ? "grid grid-cols-1 gap-6 sm:grid-cols-2" : "space-y-6"
          }
        >
          {project.gallery.map((item) => (
            <figure
              key={item.src}
              className="space-y-3 rounded-3xl border border-border bg-surface p-4"
            >
              {isComic ? (
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-ink">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 500px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1080px) 100vw, 1048px"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <figcaption className="px-1 text-sm leading-5 text-ink-muted">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Next Project Card */}
      <section className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-2">
          <p className="text-xs font-semibold leading-4 text-primary">
            Next Project
          </p>
          <ProjectTitleWithLogo
            logoKind={nextProject.logoKind}
            title={nextProject.title}
            size="compact"
          />
        </div>

        <Link
          href={`/projects/${nextProject.slug}`}
          className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
        >
          View Project
        </Link>
      </section>
    </article>
  );
}
