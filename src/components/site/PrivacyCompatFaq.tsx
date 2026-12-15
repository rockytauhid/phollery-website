import { Link } from "@tanstack/react-router";
import { ArrowRight, EyeOff, KeyRound, MapPinOff, Route, ServerOff, Wifi } from "lucide-react";

import { SITE } from "@/lib/site-config";

import { PlayCta } from "./PlayCta";
import { SectionHeading } from "./Screenshot";

const privacyPoints = [
  {
    icon: EyeOff,
    title: "No ads, analytics or telemetry",
    body: "The app contains no advertising, analytics or crash-reporting kits, and does not report how you use it.",
  },
  {
    icon: ServerOff,
    title: "No photo service of ours",
    body: "There is no developer-run server. Your photos, sign-in details and usage are not uploaded to the developer.",
  },
  {
    icon: Route,
    title: "Direct connections only",
    body: "The app talks to the servers and cloud providers you set up, and to Google Play if you make or restore a purchase.",
  },
  {
    icon: KeyRound,
    title: "Sign-in details stay on the TV",
    body: "Passwords, keys and tokens are stored on your TV, encrypted with the Android Keystore. Disconnecting a source removes them.",
  },
  {
    icon: MapPinOff,
    title: "Location is off by default",
    body: "If you turn on Photo location, the GPS position saved in a photo may be passed to your TV's Android geocoding service to find a place name.",
  },
  {
    icon: Wifi,
    title: "Phone pairing stays on your Wi-Fi",
    body: "Pairing and phone upload use a temporary server on the TV, only while that screen is open. It uses plain, unencrypted HTTP, so use it on your home Wi-Fi only.",
  },
];

export function PrivacySection() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-title"
      className="border-y border-border bg-surface-deep"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Privacy and control" title="Your photos stay between you and your sources" id="privacy-title">
          Here is plainly what the app does and does not do. The full policy has the detail.
        </SectionHeading>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {privacyPoints.map((p) => (
            <li key={p.title} className="rounded-2xl border border-border bg-card p-7">
              <p.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ul>
        <Link
          to="/privacy"
          className="mt-10 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          Read the full Privacy Policy
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

const compat = [
  {
    title: "Android TV",
    body: "Phollery is a TV-only app for Android TV running Android 8.0 or newer. It was built first for an older Sony BRAVIA on Android 8.0 with limited memory, and is operated entirely with the remote's directional pad.",
  },
  {
    title: "Google TV",
    body: "Google TV devices run Android TV underneath, but some do not show a screensaver picker in their settings. On those, choosing Phollery may take an extra step. We have not yet verified each Google TV device.",
  },
  {
    title: "Turning on the screensaver",
    body: "On TVs with a screensaver setting, it is usually under Settings, Device Preferences, Screen saver. Choose Phollery there, and set when it should start. You can switch back the same way.",
  },
  {
    title: "What to expect",
    body: "Menu names differ between brands and Android versions, and some manufacturers restrict screensavers. After choosing Phollery, let the TV go idle once to check that it starts.",
  },
];

export function Compatibility() {
  return (
    <section id="compatibility" aria-labelledby="compat-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="Compatibility and setup" title="Will it work on my TV?" id="compat-title">
        The gallery and slideshow work wherever the app installs. Using it as the system
        screensaver depends on how your TV lets you choose one.
      </SectionHeading>
      <dl className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {compat.map((c) => (
          <div key={c.title} className="border-l border-primary/40 pl-6">
            <dt className="display text-2xl">{c.title}</dt>
            <dd className="mt-2 leading-relaxed text-muted-foreground">{c.body}</dd>
          </div>
        ))}
      </dl>
      <Link
        to="/setup"
        className="mt-12 inline-flex h-13 items-center gap-2 rounded-full border border-border px-7 font-semibold transition-colors hover:bg-accent"
      >
        Open the setup guide
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </section>
  );
}

const faqs = [
  {
    q: "Which TVs are supported?",
    a: "Android TV devices running Android 8.0 or newer. The app is TV-only and is controlled with the remote. Google TV devices run Android TV as well, though choosing a screensaver works differently on some of them. See the setup guide.",
  },
  {
    q: "Where can my photos come from?",
    a: "The TV's own storage and USB drives; SMB / NAS shares, DLNA media servers, WebDAV, Nextcloud and ownCloud, Immich, Jellyfin and Plex on your home network; and Dropbox, OneDrive and public iCloud Shared Album links (still photos only). You can also send photos from your phone to the TV over Wi-Fi. Google Drive is pending: it will be switched on once Google's verification of the app is complete.",
  },
  {
    q: "What does the free version include?",
    a: "The gallery, full-screen preview, slideshow and screensaver, showing up to 30 photos from each source. There are no ads.",
  },
  {
    q: "What does the one-time unlock do?",
    a: "It removes the 30-photo limit so you can use unlimited photos across your sources. It is a single purchase through Google Play, not a subscription. The purchase restores automatically through Google Play on your TVs, and the unlock keeps working offline once it is in place. The current price is shown on Google Play in your local currency.",
  },
  {
    q: "Where do my photos and passwords go?",
    a: "Nowhere new. Phollery reads photos from the sources you connect and keeps sign-in details on the TV, encrypted with the Android Keystore. The developer runs no server and receives no photos, credentials or usage data.",
  },
  {
    q: "How do I make it my screensaver?",
    a: "On TVs with a screensaver setting, go to Settings, Device Preferences, Screen saver, and choose Phollery. If your TV does not show that setting, the setup guide describes an advanced alternative and how to undo it.",
  },
  {
    q: "Does it work with a USB drive?",
    a: "Yes. Plug the drive into the TV, open Photo source, choose Local storage and pick the folder with the built-in folder browser. If a drive goes to sleep with the TV, the app waits for it to come back rather than losing your selection.",
  },
  {
    q: "What do I need for a network source?",
    a: "The TV and the server on the same home network, plus the address and sign-in for the share or server (DLNA servers are found automatically and need no sign-in). SMB shares need SMB 2 or 3. You can enter details by scanning a code with your phone instead of typing with the remote.",
  },
  {
    q: "How do I go back to my previous screensaver?",
    a: "Open the same screensaver setting on your TV and pick the one you used before. If you plan to uninstall Phollery, switch back first. The setup guide also lists the command to restore the Android TV default.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-t border-border bg-surface-deep"
    >
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Questions" title="Before you install" id="faq-title" />
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  className="text-2xl font-normal text-primary transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-muted-foreground">
          Something else? Email{" "}
          <a
            href={`mailto:${SITE.supportEmail}`}
            className="text-foreground underline underline-offset-4 hover:text-primary"
          >
            {SITE.supportEmail}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden">
      <div className="bg-ember absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8">
        <h2 id="cta-title" className="display text-5xl sm:text-6xl">
          Give the idle screen something of yours.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Install Phollery on your Android TV, point it at a folder, and try it with 30 photos
          from each source for free.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <PlayCta />
          <Link
            to="/setup"
            className="font-semibold underline-offset-4 hover:underline"
          >
            See how setup works
          </Link>
        </div>
      </div>
    </section>
  );
}
