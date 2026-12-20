import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/content/profile";
import { About3DPrism } from "@/components/motion/Motion3DShowcase";

export const metadata: Metadata = {
  title: "About",
  description: `Background, working principles, and core toolkit of ${PROFILE.name} (${PROFILE.brandFull}).`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-12 px-4 pt-12 sm:px-6 lg:px-0 lg:pt-16">
      <header className="space-y-4">
        <p className="text-sm font-semibold leading-5 text-primary">About</p>
        <h1 className="max-w-[780px] text-[36px] leading-[44px] sm:text-[56px] sm:leading-[64px] font-semibold tracking-[-0.02em] text-ink">
          Engineering discipline meets product clarity
        </h1>
        <p className="max-w-[680px] text-base leading-7 text-ink-muted sm:text-lg">
          {PROFILE.role} based in {PROFILE.location}. Building reliable software from early specification through deployment.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-8 md:col-span-7">
          <div className="space-y-4">
            {PROFILE.aboutStory.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-[24px] text-ink-muted sm:text-base sm:leading-7"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
            >
              Start a Project
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-6 py-3 text-sm font-semibold leading-5 text-primary transition-colors hover:bg-surface-muted"
            >
              View Projects
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 sm:p-8 md:col-span-5">
          <About3DPrism />
          <div className="space-y-3 pt-1">
            <p className="text-xs font-semibold leading-4 text-primary">
              Working Principles
            </p>
            {PROFILE.principles.map((item) => (
              <div
                key={item.title}
                className="space-y-1 rounded-2xl border border-border bg-bg p-4"
              >
                <h2 className="text-sm font-semibold leading-5 text-ink">
                  {item.title}
                </h2>
                <p className="text-xs leading-[18px] text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
        <div className="space-y-2 pb-6">
          <p className="text-xs font-semibold leading-4 text-primary">
            Toolkit
          </p>
          <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink">
            Technologies I reach for
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.toolkit.map((group) => (
            <div
              key={group.group}
              className="space-y-3 rounded-2xl border border-border bg-bg p-5"
            >
              <p className="text-xs font-semibold leading-4 text-ink-muted">
                {group.group}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-lg border border-border bg-surface px-3 py-1 text-xs leading-4 text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
