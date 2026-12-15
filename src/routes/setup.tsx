import { createFileRoute, Link } from "@tanstack/react-router";

import { PlayCta } from "@/components/site/PlayCta";
import { ArticlePage, Block, Command, Note, SubHeading } from "@/components/site/Prose";
import { SITE } from "@/lib/site-config";

const title = "Set Phollery as your Android TV screensaver — setup guide";
const description =
  "How to choose Phollery as the screensaver on Android TV and Google TV, what differs between devices, and how to switch back to your previous screensaver.";

export const Route = createFileRoute("/setup")({
  component: SetupPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/setup" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/setup" }],
  }),
});

function SetupPage() {
  return (
    <ArticlePage
      eyebrow="Setup guide"
      title="Making Phollery your screensaver"
      intro="Installing the app and choosing photos takes a few minutes. Selecting it as the TV's screensaver is one more step, and that step differs between televisions. This page covers what we know, and how to undo it."
    >
      <Block title="What you need">
        <ul>
          <li>An Android TV running Android 8.0 or newer, and its remote.</li>
          <li>
            Photos in a place Phollery can read: the TV's storage, a USB drive, a server on your
            home network, or a supported cloud account.{" "}
            <Link to="/" hash="sources" className="text-foreground underline underline-offset-4">
              See the supported sources
            </Link>
            .
          </li>
          <li>For network and cloud sources, a phone on the same Wi-Fi makes sign-in easier.</li>
        </ul>
      </Block>

      <Block title="1. Install and choose your photos">
        <ol>
          <li>Install Phollery from Google Play on your TV and open it.</li>
          <li>
            The <strong>Photo source</strong> screen opens on first launch. Choose where your
            photos are.
          </li>
          <li>
            For <strong>Local storage</strong>, pick <strong>Choose photo folder</strong> and
            browse to a folder on the TV or a USB drive, then select{" "}
            <strong>Use this folder</strong>. Allow access to photos when the TV asks.
          </li>
          <li>
            For a network or cloud source, follow the on-screen pairing: scan the code with your
            phone and enter the six-digit code shown on the TV, or type with the remote.
          </li>
          <li>Check that your photos appear in the gallery.</li>
        </ol>
        <PlayCta className="mt-2" />
      </Block>

      <Block title="2. Choose Phollery as the screensaver">
        <SubHeading>If your TV has a screensaver setting</SubHeading>
        <ol>
          <li>
            Open the TV's <strong>Settings</strong>, then <strong>Device Preferences</strong>,
            then <strong>Screen saver</strong>.
          </li>
          <li>
            Before changing anything, note which screensaver is currently selected, so you can go
            back to it.
          </li>
          <li>
            Choose <strong>Phollery</strong>.
          </li>
          <li>
            Set <strong>When to start</strong> to the idle time you prefer.
          </li>
        </ol>
        <p>
          Menu names vary between brands and Android versions. If you cannot find these exact
          words, look for "Screen saver" or "Ambient mode" in the TV's settings.
        </p>

        <SubHeading>Check that it starts</SubHeading>
        <p>
          Leave the TV idle for the time you chose and confirm Phollery appears. Selecting a
          screensaver and it actually starting are separate things on some TVs, because some
          manufacturers restrict which apps may run when the TV is idle. Any button on the remote
          wakes the TV.
        </p>
      </Block>

      <Block title="Google TV and TVs without a screensaver picker">
        <p>
          Some Google TV devices do not offer a way to choose a third-party screensaver in their
          settings. Phollery's gallery and slideshow still work there; only the automatic
          screensaver is affected.
        </p>
        <Note>
          We have not yet verified this on individual Google TV devices, so we cannot promise the
          steps below work on yours. They are for people comfortable with developer tools. If that
          is not you, it is fine to use the slideshow from inside the app instead.
        </Note>
        {/* TODO(owner): add per-device Google TV steps once verified on real hardware, and
            record whether "Start now" works (see docs/DEPLOY.md in the app repository). */}
        <SubHeading>Advanced: select it from a computer</SubHeading>
        <p>
          Android stores the chosen screensaver as a setting that can be changed with Google's
          Android Debug Bridge (ADB) from a computer on the same network. This does not need root
          and does not modify the TV's system apps.
        </p>
        <ol>
          <li>
            On the TV, turn on Developer options and network (ADB) debugging, and allow your
            computer when the TV asks.
          </li>
          <li>Connect from the computer, replacing the placeholder with your TV's address.</li>
          <li>
            Read the current value first and save exactly what it prints, even if it prints{" "}
            <code>null</code>. You need it to undo the change later.
          </li>
          <li>Set Phollery as the screensaver.</li>
        </ol>
        <Command label="Connect to the TV">{"adb connect <tv ip>:5555"}</Command>
        <Command label="See which screensaver is selected now">
          {"adb shell settings get secure screensaver_components"}
        </Command>
        <p>
          If more than one device is connected, add <code>-s &lt;tv ip&gt;:5555</code> after{" "}
          <code>adb</code> in each command.
        </p>
        <Command label="Select Phollery">
          {`adb shell settings put secure screensaver_components ${SITE.packageId}/.PholleryDream`}
        </Command>
        <Note>
          <strong>Turn debugging off again when you are done.</strong> While network debugging is
          on, other devices on your network that have been allowed can control the TV. Switch off
          USB and network debugging in Developer options, revoke debugging authorisations, and
          restart the TV.
        </Note>
      </Block>

      <Block title="Going back to your previous screensaver">
        <p>
          <strong>From the TV:</strong> open the same Screen saver setting and choose the one you
          used before.
        </p>
        <p>
          <strong>From a computer:</strong> put back the value you saved before the change,
          replacing the placeholder with it:
        </p>
        <Command label="Restore the value you saved">
          {"adb shell settings put secure screensaver_components <original>"}
        </Command>
        <p>
          If the check printed <code>null</code>, nothing was set before, so remove the setting
          instead:
        </p>
        <Command label="If the saved value was null">
          {"adb shell settings delete secure screensaver_components"}
        </Command>
        <p>
          On Android TV the default is usually Backdrop, the built-in ambient screensaver. Google
          TV devices do not always use it, which is why restoring your own saved value is safer.
          If you did not save a value on an Android TV, this selects Backdrop:
        </p>
        <Command label="Select the Android TV default (Backdrop)">
          {"adb shell settings put secure screensaver_components com.google.android.backdrop/.Backdrop"}
        </Command>
        <p>
          When you have finished, turn USB and network debugging off again in Developer options.
        </p>
        <p>
          If you plan to uninstall Phollery, switch back first. Otherwise the TV falls back to
          its default on its own. Uninstalling removes only this app and its stored data.
        </p>
      </Block>

      <Block title="What we have tested">
        <ul>
          <li>
            A Sony BRAVIA KD-55X9500D running Android 8.0, the television the app was first built
            for.
          </li>
          <li>Android TV emulators from Android 8.0 upwards.</li>
        </ul>
        <p>
          Other brands and Google TV devices have not been individually verified yet. If something
          does not work on your TV, please tell us the model and Android version at{" "}
          <a
            href={`mailto:${SITE.supportEmail}`}
            className="text-foreground underline underline-offset-4"
          >
            {SITE.supportEmail}
          </a>
          .
        </p>
      </Block>
    </ArticlePage>
  );
}
