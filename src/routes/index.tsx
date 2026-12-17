import { createFileRoute } from "@tanstack/react-router";

import { Hero, HowItWorks, Showcase } from "@/components/site/HeroAndShowcase";
import { Compatibility, Faq, FinalCta, PrivacySection } from "@/components/site/PrivacyCompatFaq";
import { Features, Pricing, Sources } from "@/components/site/SourcesFeaturesPricing";
import { SITE } from "@/lib/site-config";

const title = "Phollery — your own photos as an Android TV screensaver";
const description =
  "A photo gallery and screensaver for Android TV. Show your own photos from USB, a NAS or cloud storage. Free for 30 photos per source, one-time unlock, no ads.";

// No og:image here: the screenshots are served from relative asset URLs, so hosting supplies
// the social preview image.
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Phollery",
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Android TV 8.0 and newer",
          description,
          author: { "@type": "Person", name: SITE.developer },
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <main id="main">
      <Hero />
      <Showcase />
      <HowItWorks />
      <Sources />
      <Features />
      <Pricing />
      <PrivacySection />
      <Compatibility />
      <Faq />
      <FinalCta />
    </main>
  );
}
