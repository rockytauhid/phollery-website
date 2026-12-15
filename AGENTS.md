## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Site structure

- Owner-supplied values (Play link, support email, developer, policy date) live only in `src/lib/site-config.ts`; components read them from there. Why: one place to replace placeholders before publishing.
- Shared marketing UI lives in `src/components/site/`; routes are `/` (landing), `/setup` (screensaver guide) and `/privacy` (policy text). Why: guide and policy need their own URLs for search and for the Play listing.
- Screenshots are real app captures stored as local static files in `public/screenshots/` and referenced by URL in `src/assets/*.asset.json`; never add generated app screens. Why: the owner forbids fabricated UI, and local files keep deploys self-contained (no external asset host).
- The brand mark is the app's own icon: `public/app-icon.png` (artwork as supplied, used by `Logo`) and `public/favicon.png` (same artwork). Why: the owner supplies the icon from the app repo; do not redraw it.
- Type follows the app: one sans family (Roboto, Android's default) with light headlines (`display` utility, weight 300) and regular body; no serif or heavy display faces. Why: the owner wants the site to match the app's `fontLight`/`fontRegular` look.
