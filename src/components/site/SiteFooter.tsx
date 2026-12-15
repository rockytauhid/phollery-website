import { Link } from "@tanstack/react-router";

import { SITE } from "@/lib/site-config";

import { Logo } from "./Logo";

const linkClass = "text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A photo gallery and screensaver for Android TV, made for your own pictures.
          </p>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <h2 className="mb-4 font-semibold">Phollery</h2>
          <ul className="space-y-3">
            <li>
              <Link to="/setup" className={linkClass}>
                Screensaver setup guide
              </Link>
            </li>
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/" hash="faq" className={linkClass}>
                Questions and answers
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm">
          <h2 className="mb-4 font-semibold">Support</h2>
          <p className="leading-relaxed text-muted-foreground">
            Questions or problems? Email{" "}
            <a
              href={`mailto:${SITE.supportEmail}`}
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              {SITE.supportEmail}
            </a>
            .
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Developed by {SITE.developer}.
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-muted-foreground sm:px-8">
          © {SITE.copyrightYear} {SITE.developer}. All rights reserved. Android TV, Google TV and
          Google Play are trademarks of Google LLC. Other product names belong to their owners;
          Phollery is not affiliated with or endorsed by them.
        </p>
      </div>
    </footer>
  );
}
