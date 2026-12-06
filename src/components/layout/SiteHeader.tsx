"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nicheConfig } from "@/config/niche.config";

function getBrandInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function normalizePath(path: string): string {
  return path === "/" ? "/" : path.replace(/\/+$/, "");
}

export function SiteHeader() {
  const initials = getBrandInitials(nicheConfig.brandName);
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full">
      <div className="hidden sm:block bg-slate-900 text-slate-200 text-xs py-2">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <p className="min-w-0 truncate text-slate-200">
            {nicheConfig.author.role} · <span className="text-slate-300">Málaga · Marbella · Costa del Sol</span>
          </p>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-slate-300">Urgencias y diagnóstico en 24h</span>
            <a
              href="#presupuesto"
              className="font-semibold text-sky-300 hover:text-white underline underline-offset-2 transition-colors whitespace-nowrap"
            >
              Solicitar diagnóstico →
            </a>
          </div>
        </div>
      </div>

      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 py-2.5 md:py-3">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-[44px] min-w-0 items-center gap-2.5 group lg:shrink-0"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--theme-accent)] to-[var(--theme-accent-hover)] text-sm font-black text-white shadow-xs transition-transform group-hover:scale-105">
              {initials}
            </span>
            <span className="truncate text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
              {nicheConfig.brandName}
            </span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-semibold text-slate-600 min-w-0"
          >
            {nicheConfig.navLinks.map((item) => {
              const isCurrent = normalizePath(pathname) === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={
                    isCurrent
                      ? "text-[var(--theme-accent)] underline decoration-2 underline-offset-8 whitespace-nowrap"
                      : "hover:text-[var(--theme-accent)] transition-colors whitespace-nowrap"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#presupuesto"
              className="hidden lg:inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--theme-accent)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors whitespace-nowrap shadow-xs"
            >
              Pedir presupuesto
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 hover:border-[var(--theme-accent)] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <div
            id="mobile-nav-panel"
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-xl"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {nicheConfig.navLinks.map((item) => {
                const isCurrent = normalizePath(pathname) === normalizePath(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-semibold transition-colors ${
                      isCurrent
                        ? "bg-sky-50 text-[var(--theme-accent)]"
                        : "text-slate-800 hover:bg-slate-50 hover:text-[var(--theme-accent)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-xs text-slate-400">
                      →
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-slate-200">
              <a
                href="#presupuesto"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[var(--theme-accent)] px-4 py-2.5 text-sm font-bold text-white hover:bg-[var(--theme-accent-hover)] transition-colors"
              >
                Pedir presupuesto urgente
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
