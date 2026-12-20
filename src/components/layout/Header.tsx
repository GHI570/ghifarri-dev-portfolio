"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandWordmark } from "@/components/brand/ProductLogos";

const NAV_ITEMS = [
  { label: "Work", href: "/projects", match: (p: string) => p.startsWith("/projects") },
  { label: "Process", href: "/#process", match: () => false },
  { label: "About", href: "/about", match: (p: string) => p.startsWith("/about") },
  { label: "Contact", href: "/contact", match: (p: string) => p.startsWith("/contact") },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-0">
        <div className="flex items-center justify-between py-4 sm:py-5">
          <Link href="/" onClick={() => setOpen(false)} aria-label="GHIFARRI DEV home">
            <BrandWordmark />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = pathname === "/" ? item.label === "Work" : item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm leading-5 transition-colors ${
                    active
                      ? "font-semibold text-primary"
                      : "font-normal text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold leading-5 text-ink transition-opacity hover:opacity-90"
            >
              Let&apos;s Talk
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2 text-sm font-semibold leading-5 text-ink"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-ink"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-border" />

        {open && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 border-b border-border bg-bg py-4 md:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === "/" ? item.label === "Work" : item.match(pathname);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm ${
                    active
                      ? "bg-primary-soft font-semibold text-primary"
                      : "text-ink-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
