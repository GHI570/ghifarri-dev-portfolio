import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${PROFILE.name} directly at ${PROFILE.email} for product engineering, SaaS builds, and 3D motion pipelines.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-12 px-4 pt-12 sm:px-6 lg:px-0 lg:pt-16">
      <header className="space-y-4">
        <p className="text-sm font-semibold leading-5 text-primary">Contact</p>
        <h1 className="max-w-[720px] text-[36px] leading-[44px] sm:text-[56px] sm:leading-[64px] font-semibold tracking-[-0.02em] text-ink">
          Let&apos;s build something solid
        </h1>
        <p className="max-w-[640px] text-base leading-7 text-ink-muted sm:text-lg">
          Reach out directly by email with a brief overview of what you are building, your timeline, and goals.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-primary p-6 text-ink-on-dark sm:p-8 md:col-span-6">
          <div className="space-y-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-ink-on-dark">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-xs font-semibold leading-4 text-ink-on-dark-muted">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="block break-all text-xl font-semibold leading-7 text-ink-on-dark underline-offset-4 hover:underline sm:text-2xl"
            >
              {PROFILE.email}
            </a>
            <p className="text-sm leading-[22px] text-ink-on-dark-muted">
              No contact forms or middlemen. Emails go straight to my inbox and I reply with concrete next steps.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
              >
                Email Me
              </a>
              <CopyEmailButton email={PROFILE.email} variant="dark" />
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-border-on-dark pt-4">
              {PROFILE.socials
                .filter((s) => s.external)
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm font-semibold leading-5 text-ink-on-dark underline-offset-4 hover:underline"
                  >
                    {social.label}
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 rounded-3xl border border-border bg-surface p-6 sm:p-8 md:col-span-6">
          <p className="text-xs font-semibold leading-4 text-primary">
            How I Can Help
          </p>
          <div className="grid grid-cols-1 gap-4">
            {PROFILE.engagements.map((item) => (
              <div
                key={item.title}
                className="space-y-1.5 rounded-2xl border border-border bg-bg p-4"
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
    </div>
  );
}
