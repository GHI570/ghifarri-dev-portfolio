import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col items-start gap-5 px-4 py-24 sm:px-6 lg:px-0">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="text-[36px] leading-[44px] font-semibold tracking-[-0.02em] text-ink">
        Page not found
      </h1>
      <p className="text-base leading-7 text-ink-muted">
        The page you requested does not exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
      >
        Back to Home
      </Link>
    </div>
  );
}
