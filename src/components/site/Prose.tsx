import type { ReactNode } from "react";

/** Narrow reading layout for the guide and policy pages. */
export function ArticlePage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main id="main" className="relative isolate">
      <div className="bg-dusk absolute inset-x-0 top-0 -z-10 h-96" aria-hidden="true" />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">{title}</h1>
        {intro ? (
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>
        ) : null}
        <div className="mt-12 space-y-12">{children}</div>
      </article>
    </main>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 leading-relaxed text-muted-foreground [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      <h2 className="display text-3xl text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 text-lg font-semibold text-foreground">{children}</h3>;
}

export function Command({ label, children }: { label: string; children: string }) {
  return (
    <figure>
      <figcaption className="mb-2 text-sm">{label}</figcaption>
      <pre className="overflow-x-auto rounded-xl border border-border bg-surface-deep p-4 text-sm text-foreground">
        <code>{children}</code>
      </pre>
    </figure>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-primary/40 bg-primary/5 p-5 text-foreground">
      {children}
    </p>
  );
}
