import type { ProjectLogoKind } from "@/types/project";

export function BrandWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-lg font-semibold leading-6 tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      <span className="text-ink">GHIFARRI</span>
      <span className="text-primary">DEV</span>
    </span>
  );
}

/** Exact mark from Usahalens/frontend/src/components/shell/Brand.tsx */
export function UsahaLensMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-ink"
    >
      <rect
        x="1.75"
        y="1.75"
        width="14.5"
        height="14.5"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line
        x1="5"
        y1="6.25"
        x2="13"
        y2="6.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="5"
        y1="9.5"
        x2="10"
        y2="9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12.25" cy="11.75" r="1.5" fill="currentColor" />
    </svg>
  );
}

/** Exact Playfair Display wordmark from WEB acara.in/public/styles.css & app.js */
export function AcaraLogo({ className = "text-[32px] leading-[40px]" }: { className?: string }) {
  return (
    <span
      className={`font-serif-brand inline-flex items-baseline font-semibold tracking-normal text-ink ${className}`}
    >
      <span>Acara</span>
      <span className="text-primary">.</span>
      <span>in</span>
    </span>
  );
}

/** Exact geometric mark from project app kantin/frontend-prototype/app.js:L271 */
export function KantinMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M10 9h18v20H10z" fill="#DBEAFE" />
      <path
        d="M11 28V10h16"
        stroke="#0F172A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 15l8 8M25 15l-8 8"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ProjectTitleWithLogo({
  logoKind,
  title,
  size = "card",
}: {
  logoKind: ProjectLogoKind;
  title: string;
  size?: "card" | "hero" | "compact";
}) {
  const headingClass =
    size === "hero"
      ? "text-[40px] leading-[48px] sm:text-[56px] sm:leading-[64px] font-semibold tracking-[-0.02em] text-ink"
      : size === "compact"
        ? "text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink"
        : "text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px] font-semibold tracking-[-0.02em] text-ink";

  const iconSize = size === "hero" ? 36 : 26;

  if (logoKind === "acara") {
    return (
      <AcaraLogo
        className={
          size === "hero"
            ? "text-[40px] leading-[48px] sm:text-[56px] sm:leading-[64px]"
            : "text-[24px] leading-[32px] sm:text-[32px] sm:leading-[40px]"
        }
      />
    );
  }

  if (logoKind === "usahalens") {
    return (
      <span className="inline-flex items-center gap-3">
        <UsahaLensMark size={iconSize} />
        <span className={headingClass}>{title}</span>
      </span>
    );
  }

  if (logoKind === "kantin") {
    return (
      <span className="inline-flex items-center gap-3">
        <KantinMark size={iconSize + 2} />
        <span className={headingClass}>{title}</span>
      </span>
    );
  }

  return <span className={headingClass}>{title}</span>;
}
