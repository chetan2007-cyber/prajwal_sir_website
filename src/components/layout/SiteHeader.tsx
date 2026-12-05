"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sprout, X } from "lucide-react";
import { useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";
import { ButtonLink } from "@/components/ui/Button";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-moss/12 bg-mist/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-moss/20 bg-sand/80 text-moss transition-transform duration-500 group-hover:scale-105">
            <Sprout className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="max-w-[205px] truncate font-serif text-sm font-medium tracking-tight text-moss sm:max-w-none sm:text-lg">
            {SITE_CONFIG.practitionerName}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss ${
                  active
                    ? "bg-sand/80 font-semibold text-moss"
                    : "text-canopy/85 hover:bg-moss/6 hover:text-moss"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ButtonLink href="/login" variant="ghost">
            Log in
          </ButtonLink>
          <ButtonLink href="/request-session" variant="primary">
            Request a session
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-moss/20 bg-mist-bright text-moss lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-moss/12 bg-mist-bright px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-xl px-4 text-base ${
                    active
                      ? "bg-sand/80 font-semibold text-moss"
                      : "text-canopy hover:bg-moss/6"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-moss/12 pt-3">
              <ButtonLink
                href="/login"
                variant="ghost"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Log in
              </ButtonLink>
              <ButtonLink
                href="/request-session"
                variant="primary"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Request a session
              </ButtonLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
