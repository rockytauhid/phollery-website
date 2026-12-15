import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage, Block, Note, SubHeading } from "@/components/site/Prose";
import { SITE } from "@/lib/site-config";

const title = "Privacy Policy — Phollery";
const description =
  "How Phollery for Android TV handles your photos, sign-in details and purchases: no analytics, no ads, no developer-run servers.";

// Mirrors docs/legal/PRIVACY_POLICY.md in the app repository. Keep the two in step.
export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

function PrivacyPage() {
  return (
    <ArticlePage eyebrow="Legal" title="Privacy Policy">
      <dl className="grid gap-2 text-muted-foreground sm:grid-cols-[auto_1fr] sm:gap-x-6">
        <dt className="font-semibold text-foreground">Effective date</dt>
        <dd>{SITE.privacyEffectiveDate ?? "To be confirmed before publication"}</dd>
        <dt className="font-semibold text-foreground">Developer / contact</dt>
        <dd>
          {SITE.developer} (
          <a href={`mailto:${SITE.supportEmail}`} className="underline underline-offset-4">
            {SITE.supportEmail}
          </a>
          )
        </dd>
        <dt className="font-semibold text-foreground">Applies to</dt>
        <dd>
          Phollery for Android TV (<code>{SITE.packageId}</code>)
        </dd>
      </dl>
      {SITE.privacyEffectiveDate ? null : (
        <Note>
          This policy is awaiting its effective date and final owner review. The wording below
          matches the policy bundled with the app.
        </Note>
      )}

      <Block title="1. Summary">
        <p>
          Phollery is a photo gallery and screensaver app for Android TV. It is designed to
          keep your photos and credentials under your control:
        </p>
        <ul>
          <li>
            <strong>No analytics, advertising, crash-reporting SDKs, or telemetry.</strong>
          </li>
          <li>
            <strong>No developer-operated backend servers.</strong> Phollery does not upload
            your photos, credentials, or usage data to the developer.
          </li>
          <li>
            <strong>Read-only access to remote sources.</strong> Phollery only reads photos and
            metadata from the folders or accounts you explicitly connect.
          </li>
        </ul>
      </Block>

      <Block title="2. Information the app accesses and how it is used">
        <SubHeading>2.1 Local and USB photos</SubHeading>
        <p>
          When you grant storage/media permission (<code>READ_MEDIA_IMAGES</code> on Android 13+,{" "}
          <code>READ_EXTERNAL_STORAGE</code> on Android 8–12) and select a folder on your TV or
          connected USB storage, Phollery reads supported image files (JPEG, PNG, WebP, GIF)
          and their embedded EXIF metadata (capture date and camera info) solely to display them
          in the gallery, preview, slideshow, and screensaver. Phollery does <strong>not</strong>{" "}
          read GPS coordinates from local photos unless you explicitly turn on{" "}
          <strong>Photo location</strong> (and, on Android 10+, grant{" "}
          <code>ACCESS_MEDIA_LOCATION</code>).
        </p>

        <SubHeading>2.2 Location names (reverse geocoding)</SubHeading>
        <p>
          <strong>Photo location</strong> is <strong>off by default</strong>. The first time you
          turn <strong>Photo location</strong> on (from Settings, Gallery Options, or Preview
          Options), Phollery explains how location metadata is used; for local/USB folders on
          Android 10+ (API 29+), it also requests <code>ACCESS_MEDIA_LOCATION</code> (never general
          device location, and never for remote/cloud sources or from the non-interactive
          screensaver). If you decline the permission, <strong>Photo location</strong> remains
          off. While <strong>Photo location</strong> is off, Phollery does not extract GPS
          coordinates or call Android's <code>Geocoder</code> (in Gallery, Preview, Slideshow,
          Screensaver, or Preview Photo Details). When enabled:
        </p>
        <ul>
          <li>
            <strong>Immich:</strong> Displays <code>city</code> / <code>country</code> place names
            already provided by your Immich server (without sending coordinates to Android's{" "}
            <code>Geocoder</code> for the footer).
          </li>
          <li>
            <strong>
              Local/USB, SMB/NAS, WebDAV/Nextcloud, Plex, Jellyfin, DLNA (JPEG only), Dropbox,
              OneDrive, Apple iCloud Shared Albums, and Google Drive:
            </strong>{" "}
            Reads embedded GPS coordinates (via <code>MediaStore.setRequireOriginal</code> +
            direct-file fallback for Local/USB, or bounded 64 KB header / cached-file EXIF reads
            for remote sources) and passes them to the Android system <code>Geocoder</code>{" "}
            service on your TV to turn them into a human-readable place name (for example, suburb
            and country). Resolved place names are cached locally on the TV so repeated lookups
            are avoided. Processing of coordinates by the system geocoder is governed by your
            TV's Android / Google location services privacy policy.
          </li>
        </ul>
        <p>
          The complete text of this policy is also readable offline in the app under{" "}
          <strong>Settings → Privacy policy</strong>.
        </p>

        <SubHeading>2.3 Local network (LAN) and self-hosted sources</SubHeading>
        <p>
          If you connect a local network source (SMB/NAS, DLNA/UPnP, WebDAV/Nextcloud, Immich,
          Jellyfin, or Plex):
        </p>
        <ul>
          <li>
            Phollery communicates directly with the server address you configure (or discover
            on your local Wi-Fi when you explicitly run Scan/Find).
          </li>
          <li>
            Connection credentials (such as passwords, API keys, or access tokens) are stored
            locally on your TV, encrypted using the Android Keystore, and are never logged or sent
            to the developer.
          </li>
        </ul>

        <SubHeading>2.4 Phone QR pairing and LAN photo upload</SubHeading>
        <p>
          When you open a QR setup screen or the <strong>Upload</strong> screen on your TV, Photo
          Dream temporarily starts a local-network-only HTTP server on your TV so your phone on
          the same Wi-Fi can send connection details or upload photos directly to the TV (
          <code>Pictures/Phollery</code>). This server runs only while that screen is open and
          communicates strictly over your local Wi-Fi network.
        </p>

        <SubHeading>
          2.5 Cloud storage sources (Dropbox, OneDrive, iCloud Shared Albums, and optional Google
          Drive)
        </SubHeading>
        <p>If you choose to connect a cloud photo source:</p>
        <ul>
          <li>
            <strong>Dropbox:</strong> Uses read-only OAuth 2.0 scopes (
            <code>files.metadata.read</code>, <code>files.content.read</code>) to list and
            download photos from the folder you select.
          </li>
          <li>
            <strong>Microsoft OneDrive:</strong> Uses read-only OAuth 2.0 scopes (
            <code>Files.Read</code>, <code>offline_access</code>) to list and download photos from
            the folder you select.
          </li>
          <li>
            <strong>Apple iCloud Shared Albums:</strong> Reads photos from a public shared-album
            link you provide, without requiring your Apple ID or password.
          </li>
          <li>
            <strong>Google Drive (if enabled in your build):</strong> Uses read-only OAuth 2.0
            scope (<code>drive.readonly</code>) solely to list and display photos from the folder
            you select. Phollery's use of information received from Google APIs will adhere to
            the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </li>
        </ul>
        <p>
          OAuth tokens are stored locally on your TV, encrypted with the Android Keystore, and are
          sent only to the respective cloud provider's official API endpoints.
        </p>

        <SubHeading>2.6 Local caches</SubHeading>
        <p>
          To keep browsing fast and allow offline screensaver playback, Phollery stores
          thumbnail images, a photo index, and a size-bounded cache of recently viewed remote
          photos in app-private storage on your TV.
        </p>

        <SubHeading>2.7 Purchases (Google Play Billing)</SubHeading>
        <p>
          If you purchase an in-app unlock through Google Play, payment processing is handled
          entirely by Google Play. Phollery receives only your purchase entitlement status from
          Google Play Billing and caches that unlock state locally so the screensaver can work
          offline. Phollery does not collect or store payment card details.
        </p>
      </Block>

      <Block title="3. Data sharing">
        <p>
          Phollery does not sell, rent, or share your personal data with third parties. Network
          traffic goes only to:
        </p>
        <ol>
          <li>The local servers or cloud photo providers you explicitly configure;</li>
          <li>
            Your TV's system <code>Geocoder</code> service when resolving photo GPS coordinates to
            place names (only when Photo location is enabled); and
          </li>
          <li>Google Play (if you make or restore a purchase through Google Play).</li>
        </ol>
      </Block>

      <Block title="4. Data retention and deletion">
        <p>All settings, caches, and encrypted credentials are stored locally on your TV:</p>
        <ul>
          <li>
            You can remove a connected source's credentials, index, and cached remote photos at
            any time via <strong>Settings → Photo source → Disconnect</strong>.
          </li>
          <li>
            You can clear all app data or uninstall Phollery via your Android TV's{" "}
            <strong>Settings → Apps</strong> menu. Uninstalling the app deletes all app-private
            caches and encrypted credentials. (Photos uploaded to{" "}
            <code>Pictures/Phollery</code> remain in your TV's shared Pictures folder until you
            delete them.)
          </li>
        </ul>
      </Block>

      <Block title="5. Children's privacy">
        <p>
          Phollery is a general-audience utility app and does not knowingly collect personal
          information from children.
        </p>
      </Block>

      <Block title="6. Changes to this policy">
        <p>
          We may update this Privacy Policy as features change. The latest version will be
          available in the app and at the published policy URL with an updated effective date.
        </p>
      </Block>

      <Block title="7. Contact">
        <p>
          If you have questions about this Privacy Policy, contact:{" "}
          <strong>{SITE.developer}</strong> —{" "}
          <a
            href={`mailto:${SITE.supportEmail}`}
            className="text-foreground underline underline-offset-4"
          >
            {SITE.supportEmail}
          </a>
        </p>
      </Block>
    </ArticlePage>
  );
}
