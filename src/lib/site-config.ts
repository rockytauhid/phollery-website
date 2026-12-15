/**
 * Owner-supplied values for the Phollery website.
 * Replace each TODO before publishing; components read everything from here.
 */
interface SiteConfig {
  name: string;
  packageId: string;
  /** TODO(owner): Google Play listing URL once the app is published, e.g.
   *  https://play.google.com/store/apps/details?id=com.phollery.tv */
  playUrl: string | null;
  supportEmail: string;
  developer: string;
  copyrightYear: number;
  /** TODO(owner): effective date of the privacy policy, e.g. "1 January 2027". */
  privacyEffectiveDate: string | null;
}

export const SITE: SiteConfig = {
  name: "Phollery",
  packageId: "com.phollery.tv",
  playUrl: null,
  supportEmail: "rockytauhid@gmail.com",
  developer: "Rocky Adam Tauhid",
  copyrightYear: 2026,
  privacyEffectiveDate: null,
};
