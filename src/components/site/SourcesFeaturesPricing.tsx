import {
  CalendarDays,
  Check,
  Cloud,
  Film,
  Images,
  Network,
  Shuffle,
  Smartphone,
  Star,
  Tv,
} from "lucide-react";

import photoSource from "@/assets/photo-source.webp.asset.json";

import { PlayCta } from "./PlayCta";
import { Screenshot, SectionHeading } from "./Screenshot";

// Owner-confirmed: 10 sources in the default Google Play build (Dec 2026). Google Drive is
// built but switched off until Google's verification completes, so it carries a status pill.
// Google Photos is not planned and is not mentioned.
const sourceGroups = [
  {
    icon: Tv,
    title: "On your TV",
    items: [
      { name: "TV storage", note: "Any folder of photos on the TV itself." },
      { name: "USB drives", note: "Browse a connected drive with the built-in folder picker." },
      {
        name: "Sent from your phone",
        note: "Upload up to 50 photos at a time from a phone browser on the same Wi-Fi.",
      },
    ],
  },
  {
    icon: Network,
    title: "On your home network",
    items: [
      { name: "SMB / NAS shares", note: "SMB 2 and 3. SMB 1 is not supported." },
      { name: "DLNA / UPnP media servers", note: "Found on your network, no sign-in." },
      { name: "WebDAV, Nextcloud and ownCloud", note: "" },
      { name: "Immich", note: "Albums or recent photos from your own server." },
      { name: "Jellyfin", note: "" },
      { name: "Plex", note: "Photo libraries, linked with a code." },
    ],
  },
  {
    icon: Cloud,
    title: "In the cloud",
    items: [
      { name: "Dropbox", status: "", note: "View-only access to the folder you choose." },
      { name: "Microsoft OneDrive", status: "", note: "View-only access to the folder you choose." },
      {
        name: "Apple iCloud Shared Albums",
        status: "",
        note: "Public shared-album links only, still photos only (Live Photo videos are not included). This relies on an unofficial Apple interface and may stop working if Apple changes it. The link is sent from your phone to the TV over your home Wi-Fi without HTTPS.",
      },
      {
        name: "Google Drive",
        status: "Pending",
        note: "View-only access to the folder you choose. Not available yet: it will be switched on once Google's verification of the app is complete.",
      },
    ],
  },
];

export function Sources() {
  return (
    <section id="sources" aria-labelledby="sources-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Photo sources" title="Use the photos where they already are" id="sources-title">
        Phollery reads your pictures in place. It only reads; it does not change or delete
        photos on network or cloud sources.
      </SectionHeading>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {sourceGroups.map((group) => (
          <article key={group.title} className="rounded-2xl border border-border bg-card p-7">
            <group.icon className="size-6 text-primary" aria-hidden="true" />
            <h3 className="display mt-4 text-3xl">{group.title}</h3>
            <ul className="mt-6 space-y-4">
              {group.items.map((item) => (
                <li key={item.name}>
                  <p className="flex flex-wrap items-center gap-2 font-semibold">
                    {item.name}
                    {"status" in item && item.status ? (
                      <span className="rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-wider text-primary">
                        {item.status}
                      </span>
                    ) : null}
                  </p>
                  {item.note ? (
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {item.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-14 grid items-center gap-8 md:grid-cols-5 md:gap-12">
        <Screenshot
          className="md:col-span-3"
          src={photoSource.url}
          alt="Photo source screen listing Local storage, SMB / NAS, DLNA / Media Server, WebDAV / Nextcloud, Immich, Jellyfin, Plex, Dropbox and OneDrive"
        />
        <div className="space-y-4 text-muted-foreground md:col-span-2">
          <p className="leading-relaxed">
            <strong className="font-semibold text-foreground">Supported files:</strong> JPEG, PNG,
            WebP and GIF.
          </p>
          <p className="leading-relaxed">
            <strong className="font-semibold text-foreground">Good to know:</strong> network and
            cloud sources show up to 10,000 photos each (5,000 for iCloud Shared Albums), and single
            photos over 24 MB are not shown from SMB, DLNA and WebDAV sources.
          </p>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Images,
    title: "A screensaver that is yours",
    body: "When the TV goes idle it shows your pictures, with a small clock in the corner. Fade, slide, zoom, flip or dissolve between photos, or use a plain cut.",
  },
  {
    icon: Star,
    title: "Favourites",
    body: "Star the photos you like most, then have the screensaver play only those, or everything.",
  },
  {
    icon: Shuffle,
    title: "Your order, your pace",
    body: "Newest first, oldest first or shuffled, at a slow, medium or fast pace: 15, 8 or 3 seconds a photo.",
  },
  {
    icon: CalendarDays,
    title: "When and where",
    body: "Show the date each photo was taken. Place names are optional and switched off until you turn them on.",
  },
  {
    icon: Film,
    title: "Photos that move",
    body: "Plays Android and Samsung Motion Photos, iPhone Live Photos with their paired clip, and animated GIFs where the source supports it.",
  },
  {
    icon: Smartphone,
    title: "Send photos from your phone",
    body: "Scan a code on the TV and upload pictures from your phone's browser over your home Wi-Fi.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="border-y border-border bg-surface-deep"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Features" title="Small things that make it pleasant" id="features-title" />
        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title}>
              <f.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const plans = [
  {
    name: "Free",
    price: "No cost",
    points: [
      "Up to 30 photos per source",
      "Gallery, preview, slideshow and screensaver",
      "No ads",
    ],
  },
  {
    name: "One-time unlock",
    price: "See current price on Google Play",
    points: [
      "Unlimited photos across your sources",
      "A single purchase through Google Play",
      "No subscription",
      "Restores automatically through Google Play on your TVs",
      "Works offline on the TV once unlocked",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Free and one-time unlock" title="Try it first. Pay once, if you want more." id="pricing-title">
        The free version shows up to 30 photos from each source. One purchase removes that limit.
        There is nothing to renew.
      </SectionHeading>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {plans.map((plan, i) => (
          <article
            key={plan.name}
            className={`rounded-2xl border p-8 ${i === 1 ? "border-primary/50 bg-card" : "border-border bg-card/50"}`}
          >
            <h3 className="display text-3xl">{plan.name}</h3>
            <p className={`mt-2 text-sm ${i === 1 ? "text-primary" : "text-muted-foreground"}`}>
              {plan.price}
            </p>
            <ul className="mt-7 space-y-3.5">
              {plan.points.map((point) => (
                <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <Check className="mt-1 size-4 text-primary" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <PlayCta />
        <p className="text-sm text-muted-foreground">
          Prices are set and shown by Google Play in your local currency.
        </p>
      </div>
    </section>
  );
}
