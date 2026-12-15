import { Link } from "@tanstack/react-router";

import { Logo } from "./Logo";
import { PlayCta } from "./PlayCta";

const sections = [
  { hash: "sources", label: "Photo sources" },
  { hash: "features", label: "Features" },
  { hash: "pricing", label: "Free & unlock" },
  { hash: "privacy", label: "Privacy" },
  { hash: "faq", label: "FAQ" },
];

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="Phollery home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {sections.map((s) => (
            <Link key={s.hash} to="/" hash={s.hash} className={linkClass}>
              {s.label}
            </Link>
          ))}
          <Link to="/setup" className={linkClass} activeProps={{ className: "text-foreground" }}>
            Setup guide
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/setup" className={`${linkClass} lg:hidden`}>
            Setup guide
          </Link>
          <PlayCta size="sm" className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
