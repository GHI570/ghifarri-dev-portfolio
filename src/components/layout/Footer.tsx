import { PROFILE } from "@/content/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function Footer() {
  return (
    <footer className="mt-16 w-full bg-ink text-ink-on-dark">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-0 lg:pb-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[680px] space-y-3">
            <p className="text-xs font-semibold leading-4 text-ink-on-dark-muted">
              Contact
            </p>
            <h2 className="text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink-on-dark">
              Ready to ship your next product
            </h2>
            <p className="text-sm leading-[22px] text-ink-on-dark-muted">
              Available for freelance builds, MVP sprints, and product collaborations.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-base font-semibold leading-6 text-ink-on-dark underline-offset-4 hover:underline sm:text-lg"
              >
                {PROFILE.email}
              </a>
              <CopyEmailButton email={PROFILE.email} variant="dark" />
            </div>
          </div>

          <div className="shrink-0">
            <a
              href={`mailto:${PROFILE.email}?subject=Project%20Inquiry`}
              className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-7 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90 md:w-auto"
            >
              Email Me
            </a>
          </div>
        </div>

        <div className="my-12 h-px w-full bg-border-on-dark" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-4 text-ink-on-dark-muted">
            © 2026 {PROFILE.name}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.external ? "_blank" : undefined}
                rel={s.external ? "noreferrer noopener" : undefined}
                className="text-sm leading-5 text-ink-on-dark transition-opacity hover:opacity-80"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
