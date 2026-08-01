"use client";

import { useEffect, useState } from "react";
import { AppStoreBadge } from "./ui/AppStoreBadge";
import { Wordmark } from "./ui/Wordmark";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#what-it-checks", label: "What it checks" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Wordmark />

        {/* No hamburger — the app's forbidden-patterns list rules it out, and
            four anchors don't need one. They collapse to the CTA on mobile. */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-ink-2 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hidden below sm: the badge is too wide to sit beside the wordmark at
            375px, and the hero carries the same CTA a screen-height below. */}
        <div className="hidden sm:block">
          <AppStoreBadge size="sm" />
        </div>
      </nav>
    </header>
  );
}
