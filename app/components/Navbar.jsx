"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import HoverLink from "./HoverLink";
import { NavbarProvider } from "./NavbarContext";

const NAV_ITEMS = [
  { href: "/", preset: "work", label: "Work" },
  { href: "/timeline", preset: "hero", label: "Timeline" },
  { href: "/about", preset: "about", label: "About" },
  { href: "/notes", preset: "notes", label: "Notes" },
  { href: "/interaction-archive", preset: "interactions_nav", label: "Interactions" },
  { href: "/dev", preset: "terminal", label: "Terminal" },
];

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/emran-hossain-80ab17190/",
    preset: "linkedin",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/git-emran",
    preset: "github",
    label: "GitHub",
  },
  {
    href: "https://www.instagram.com/designwithemran/",
    preset: "instagram",
    label: "Instagram",
  },
  {
    href: "https://my-blog-omega-ashy.vercel.app/",
    preset: "blog",
    label: "Blog",
  },
];

function isRouteActive(pathname, href) {
  if (href === "/") {
    return pathname === "/" || pathname.startsWith("/case-study");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hide default nav in terminal mode
  if (pathname === "/dev" || pathname.startsWith("/dev/")) {
    return null;
  }

  return (
    <NavbarProvider>
      <header
        className="sticky top-0 z-30 w-full bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80 overflow-x-clip"
        data-navbar="true"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 h-14 flex items-center justify-between gap-4 min-w-0">
          {/* Left Identity */}
          <HoverLink
            href="/"
            preset="work"
            onClick={() => setMobileOpen(false)}
            className="no-underline hover:no-underline flex items-center gap-2.5 text-[11px] sm:text-xs tracking-[0.08em] uppercase min-w-0"
          >
            <span className="font-semibold text-neutral-900 dark:text-white shrink-0">
              Emran Hossain
            </span>
            <span className="hidden lg:inline text-neutral-400 dark:text-neutral-500 font-normal truncate">
              Product Design Lead + Engineer
            </span>
          </HoverLink>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7 shrink-0"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <HoverLink
                  key={item.href}
                  href={item.href}
                  preset={item.preset}
                  className={`no-underline hover:no-underline text-[11px] tracking-[0.08em] uppercase font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </HoverLink>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden shrink-0 text-[11px] tracking-[0.08em] uppercase font-medium text-neutral-700 dark:text-neutral-200 py-1.5 px-2 -mr-2 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <nav
            className="md:hidden border-t border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-black px-5 sm:px-8 py-4 flex flex-col gap-3"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <HoverLink
                  key={item.href}
                  href={item.href}
                  preset={item.preset}
                  onClick={() => setMobileOpen(false)}
                  className={`no-underline hover:no-underline text-xs tracking-[0.08em] uppercase font-medium py-1.5 ${
                    active
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-neutral-600 dark:text-neutral-300"
                  }`}
                >
                  {item.label}
                </HoverLink>
              );
            })}
          </nav>
        )}
      </header>
    </NavbarProvider>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();

  // Hide in terminal mode
  if (pathname === "/dev" || pathname.startsWith("/dev/")) {
    return null;
  }

  return (
    <NavbarProvider>
      <footer
        className="w-full border-t border-neutral-200/70 dark:border-neutral-800/70 bg-white/60 dark:bg-black/60 mt-auto"
        data-navbar="true"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] tracking-[0.08em] uppercase text-neutral-500 dark:text-neutral-400">
          <span>© {new Date().getFullYear()} Emran Hossain</span>
          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <HoverLink
                key={link.label}
                preset={link.preset}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline hover:no-underline text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
              >
                {link.label}
              </HoverLink>
            ))}
          </div>
        </div>
      </footer>
    </NavbarProvider>
  );
}

export default Navbar;
