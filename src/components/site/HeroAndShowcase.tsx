import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import folderPicker from "@/assets/folder-picker.webp.asset.json";
import gallery from "@/assets/gallery.webp.asset.json";
import preview from "@/assets/preview.webp.asset.json";
import settings from "@/assets/settings.webp.asset.json";
import slideshowSm from "@/assets/slideshow-sm.webp.asset.json";
import slideshow from "@/assets/slideshow.webp.asset.json";

import { PlayCta } from "./PlayCta";
import { Screenshot, SectionHeading } from "./Screenshot";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="bg-dusk absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 text-center sm:px-8 sm:pt-24">
        <p className="eyebrow">Photo gallery and screensaver for Android TV</p>
        <h1 id="hero-title" className="display mx-auto mt-5 max-w-4xl text-4xl sm:text-6xl">
          Your own photos, on your TV while it rests.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Phollery turns an idle Android TV into a quiet slideshow of your pictures, from a USB
          drive, your home network or your cloud storage.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <PlayCta />
          <Link
            to="/setup"
            className="inline-flex h-13 items-center gap-2 rounded-full border border-border px-7 font-semibold transition-colors hover:bg-accent"
          >
            How setup works
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          For Android TV running Android 8.0 or newer. Built for the TV remote. No ads, no
          subscription.
        </p>

        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="rounded-[1.25rem] border border-border bg-surface-deep p-2 shadow-screen sm:p-3">
            <img
              src={slideshow.url}
              srcSet={`${slideshowSm.url} 800w, ${slideshow.url} 1600w`}
              sizes="(min-width: 960px) 880px, 92vw"
              alt="The screensaver on a TV screen: a misty lake with the date, time and the place name Waimangu, New Zealand"
              width={1600}
              height={900}
              fetchPriority="high"
              className="aspect-video w-full rounded-xl object-cover"
            />
          </div>
          <div
            className="mx-auto h-5 w-24 bg-linear-to-b from-accent to-secondary sm:h-7 sm:w-32"
            aria-hidden="true"
          />
          <div className="mx-auto h-1.5 w-56 rounded-full bg-accent sm:w-80" aria-hidden="true" />
          <p className="mt-5 text-xs text-muted-foreground">
            Real screensaver capture from the app, shown in an illustrated TV frame.
          </p>
        </div>
      </div>
    </section>
  );
}

const showcase = [
  {
    title: "Browse by year and month",
    body: "The gallery opens straight onto your newest photos in a three-row timeline. Year and month shortcuts follow the highlighted photo, with its date and place shown below.",
    src: gallery.url,
    alt: "Phollery gallery: three rows of square travel photo thumbnails with year and month shortcuts, a date and a place name",
  },
  {
    title: "See one photo properly",
    body: "Open any picture full screen. Mark it as a favourite, start a slideshow from it, or open its details: date and time, camera, exposure and, if you choose, location.",
    src: preview.url,
    alt: "Full-screen photo preview of a turquoise crater lake with a 4 of 24 counter and favourite, play and settings icons",
  },
  {
    title: "Set the pace once",
    body: "Speed, transition style, order and what fills the bars beside a portrait photo are shared by the slideshow and the screensaver, so both look the same.",
    src: settings.url,
    alt: "Settings panel over the gallery with Photo date, Photo location, Photo motion, Fill Bars, Speed, Style and Order options",
  },
];

export function Showcase() {
  return (
    <section aria-labelledby="showcase-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="A look inside" title="Made to be used from the sofa" id="showcase-title">
        Everything works with the directional pad on your TV remote. These are screens from the
        app itself.
      </SectionHeading>
      <div className="mt-16 space-y-20">
        {showcase.map((item, i) => (
          <div key={item.title} className="grid items-center gap-8 md:grid-cols-5 md:gap-12">
            <Screenshot
              src={item.src}
              alt={item.alt}
              className={`md:col-span-3 ${i % 2 === 1 ? "md:order-2" : ""}`}
            />
            <div className="md:col-span-2">
              <h3 className="display text-3xl">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-12 text-sm text-muted-foreground">
        Screenshots captured on a 1080p Android TV emulator.
      </p>
    </section>
  );
}

const steps = [
  {
    title: "Choose where your photos live",
    body: "On first launch Phollery asks for a photo source: a folder on the TV or a USB drive, a server on your home network, or a cloud account.",
  },
  {
    title: "Pick a folder or album",
    body: "Browse to the folder or album you want. For network and cloud sources you can pair with your phone by scanning a code, instead of typing with the remote.",
  },
  {
    title: "Browse, preview or play",
    body: "Look through the gallery, open a photo full screen, or start a slideshow whenever you like.",
  },
  {
    title: "Make it your screensaver",
    body: "Select Phollery as the screensaver in your TV's settings. Where that setting lives depends on the TV, so we wrote a guide.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="border-y border-border bg-surface-deep"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="How it works" title="Four steps, then leave it alone" id="how-title" />
          <ol className="mt-10 space-y-8">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                <span
                  className="display flex size-11 items-center justify-center rounded-full border border-primary/40 text-xl text-primary"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            to="/setup"
            className="mt-10 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            Read the screensaver setup guide
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <Screenshot
          className="self-center"
          src={folderPicker.url}
          alt="Folder picker listing the SamplePhotos and Travel folders, with Sort, Up and Use this folder buttons"
          caption="The built-in folder browser covers the TV's storage and USB drives."
        />
      </div>
    </section>
  );
}
