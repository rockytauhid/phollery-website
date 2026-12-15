import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A real 16:9 app capture with reserved space, lazy-loaded below the first screen. */
export function Screenshot({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        width={1440}
        height={810}
        loading="lazy"
        decoding="async"
        className={cn(
          "aspect-video w-full rounded-xl border border-border bg-surface-deep object-cover shadow-screen",
        )}
      />
      {caption ? (
        <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  id,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  id: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-3 text-4xl sm:text-5xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p>
      ) : null}
    </div>
  );
}
