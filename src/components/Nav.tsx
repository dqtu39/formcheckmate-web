import { AppStoreBadge } from "./ui/AppStoreBadge";
import { Wordmark } from "./ui/Wordmark";

const links = [
  { href: "/#what-it-checks", label: "What it checks" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "Questions" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 px-5 sm:px-8 backdrop-blur-xl [@media(prefers-reduced-transparency:reduce)]:bg-bg">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6"
      >
        <Wordmark />

        {/* Four anchors on one page don't need a menu button; on a phone they
            give way to the name and the App Store status. */}
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-[15px] text-ink-2 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <AppStoreBadge size="nav" />
      </nav>
    </header>
  );
}
