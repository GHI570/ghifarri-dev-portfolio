import Link from "next/link";
import { PROFILE } from "@/content/profile";
import { getAllProjects } from "@/content/projects";
import {
  About3DPrism,
  Hero3DOrbital,
  Services3DPipeline,
} from "@/components/motion/Motion3DShowcase";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export default function HomePage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16 px-4 pt-10 sm:px-6 lg:px-0 lg:pt-14">
      {/* Hero Bento Section */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <Reveal className="flex flex-col justify-between gap-8 pt-2 lg:col-span-6 lg:pt-4">
          <div className="space-y-5">
            <p className="text-sm font-semibold leading-5 text-primary">
              {PROFILE.role}
            </p>
            <h1 className="text-[36px] leading-[44px] sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px] font-semibold tracking-[-0.02em] text-ink">
              {PROFILE.headline}
            </h1>
            <p className="max-w-[560px] text-base leading-7 text-ink-muted sm:text-lg">
              {PROFILE.lead}
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-7 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
              >
                Start a Project
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-6 py-3 text-sm font-semibold leading-5 text-primary transition-colors hover:bg-surface-muted"
              >
                Explore Work
              </Link>
            </div>
          </div>

          {/* Proof Metrics Strip */}
          <div className="grid grid-cols-3 divide-x divide-border rounded-[20px] border border-border bg-surface p-5">
            {PROFILE.proofMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={idx === 0 ? "pr-4" : idx === 2 ? "pl-4" : "px-4"}
              >
                <p
                  className={`text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] ${
                    metric.accent ? "text-primary" : "text-ink"
                  }`}
                >
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-4 text-ink-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <Hero3DOrbital />
        </Reveal>
      </section>

      {/* Selected Work Grid */}
      <Reveal>
        <ProjectGrid projects={projects} />
      </Reveal>

      {/* Process & Capabilities Band */}
      <section
        id="process"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
      >
        <Reveal className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-2">
            <p className="text-xs font-semibold leading-4 text-primary">
              How I Work
            </p>
            <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
              Structured execution, zero guesswork
            </h2>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {PROFILE.processSteps.map((step) => (
              <div
                key={step.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-bg p-6"
              >
                <h3 className="text-lg font-semibold leading-6 text-ink">
                  {step.title}
                </h3>
                <p className="text-sm leading-[22px] text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex flex-col justify-between gap-6 rounded-3xl bg-primary p-6 text-ink-on-dark sm:p-8 lg:col-span-5"
        >
          <div className="flex flex-col gap-5">
            <Services3DPipeline />
            <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink-on-dark">
              What we can build
            </h2>
            <ul className="divide-y divide-border-on-dark">
              {PROFILE.services.map((service) => (
                <li
                  key={service}
                  className="py-3 text-sm leading-5 text-ink-on-dark"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
          >
            Discuss a Project
          </Link>
        </Reveal>
      </section>

      {/* About & Core Toolkit Band */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch">
        <Reveal className="flex flex-col justify-between gap-5 rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold leading-4 text-primary">
              About
            </p>
            <About3DPrism />
            <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
              {PROFILE.aboutShortHeading}
            </h2>
            <p className="text-sm leading-[22px] text-ink-muted">
              {PROFILE.aboutShortCopy}
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex w-fit text-sm font-semibold leading-5 text-primary hover:underline"
          >
            Read Full Story
          </Link>
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 sm:p-8"
        >
          <p className="text-xs font-semibold leading-4 text-primary">
            Toolkit
          </p>
          <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
            Core Toolkit
          </h2>
          <p className="text-sm leading-[22px] text-ink-muted">
            Practical tools used across full-stack web apps, data workflows, and 3D media.
          </p>
          <div className="space-y-5 pt-1">
            {PROFILE.toolkit.map((group) => (
              <div key={group.group} className="space-y-2">
                <p className="text-xs font-semibold leading-4 text-ink-muted">
                  {group.group}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-lg bg-surface-muted px-3 py-1 text-xs leading-4 text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
