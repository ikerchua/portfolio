"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { locales, type Locale } from "@/content/types";
import type { Dictionary } from "@/content/dictionary";

const SECTIONS = ["about", "projects", "journey", "services", "contact"] as const;

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function ThemeToggle({ t }: { t: Dictionary["theme"] }) {
  const theme = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme ?? "light", () => "light");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
  };
  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={theme === "dark" ? t.toLight : t.toDark} data-testid="theme-toggle">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4a8 8 0 0 1 0 16Z" className="fill" />
      </svg>
    </button>
  );
}

export function Header({ locale, t, theme, language }: { locale: Locale; t: Dictionary["nav"]; theme: Dictionary["theme"]; language: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const home = pathname === `/${locale}`;
  const to = (section: string) => (home ? `#${section}` : `/${locale}#${section}`);

  // Switching language is a client navigation to another <html>: React drops the `js` class and the theme
  // that the boot script added (which also broke the mobile menu). Put them back before the next paint.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    try {
      if (localStorage.getItem("theme") === "dark") root.dataset.theme = "dark";
    } catch {
      /* storage blocked: nothing to restore */
    }
  }, [locale]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // The focused link is about to be hidden; hand focus back to the button that opened the menu.
      menuButton.current?.focus();
      setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header" data-header data-intro data-open={open}>
      <nav className="nav-pill" aria-label="Principal">
        <Link href={`/${locale}`} className="brand" aria-label="Iker Francia Bravo" onClick={() => setOpen(false)}>
          <svg viewBox="-20 -6 90 112" aria-hidden="true">
            <path d="M-14 0H8M-14 48H8M-14 100H8M8 0V100M8 0H34C50 0 56 10 56 23C56 38 46 47 32 47H8M32 47C52 47 62 58 62 73C62 90 50 100 32 100H8" />
          </svg>
        </Link>
        <ul className="nav-links" id="nav-links">
          {SECTIONS.map((section) => (
            <li key={section}>
              <a href={to(section)} onClick={() => setOpen(false)}>
                {t[section]}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-tools">
          <ul className="langs" aria-label={language}>
            {locales.map((code) => (
              <li key={code}>
                <Link href={pathname.replace(/^\/[a-z]{2}(?=\/|$)/, `/${code}`)} hrefLang={code} aria-current={code === locale ? "true" : undefined}>
                  {code.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle t={theme} />
          <button ref={menuButton} type="button" className="icon-button menu-button" aria-expanded={open} aria-controls="nav-links" aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={open ? "M5 5L19 19M19 5L5 19" : "M3 7H21M3 12H21M3 17H21"} />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
