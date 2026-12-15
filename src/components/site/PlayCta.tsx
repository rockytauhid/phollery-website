import { Play } from "lucide-react";

import { SITE } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors";
const sizes = {
  sm: "h-10 px-4 text-sm",
  lg: "h-13 px-7 text-base",
};

/** Google Play install button. Shows a non-link "coming soon" state until SITE.playUrl is set. */
export function PlayCta({ size = "lg", className }: { size?: "sm" | "lg"; className?: string }) {
  if (SITE.playUrl) {
    return (
      <a
        href={SITE.playUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          base,
          sizes[size],
          "bg-primary text-primary-foreground hover:bg-primary/90",
          className,
        )}
      >
        <Play className="size-4 fill-current" aria-hidden="true" />
        Get it on Google Play
      </a>
    );
  }
  return (
    <span
      className={cn(
        base,
        sizes[size],
        "border border-primary/50 bg-primary/10 text-primary",
        className,
      )}
    >
      <Play className="size-4 fill-current" aria-hidden="true" />
      Coming soon to Google Play
    </span>
  );
}
