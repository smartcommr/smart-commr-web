// Everything a maintainer may need to change before launch lives here.
// Placeholders are marked TODO and listed in the README.

const repo = "https://github.com/smartcommr/smart-commr";
const mobileReleases = "https://github.com/smartcommr/smart-commr-mobile/releases";

export const site = {
  name: "SMART CoMM-R",
  tagline: "Community mobilization, off paper and on the phone.",
  description:
    "Open-source web and mobile platform for the CoMM-R community mobilization, monitoring and reporting tools. Works offline in the field and runs on your own server.",
  url: "https://smartcommr.com",
  email: "support@smartcommr.com",
  securityEmail: "support@smartcommr.com",
  supportResponse: "2 business days",
  repo,
  repoSlug: "smartcommr/smart-commr",
  issues: `${repo}/issues`,
  newIssue: `${repo}/issues/new/choose`,
  goodFirstIssues: `${repo}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`,
  discussions: `${repo}/discussions`,
  releases: `${repo}/releases`,
  contributing: `${repo}/blob/main/CONTRIBUTING.md`,
  codeOfConduct: `${repo}/blob/main/CODE_OF_CONDUCT.md`,
  deploymentGuide: `${repo}/blob/main/docs/deployment.md`,
  userGuide: `${repo}/blob/main/docs/user-guide.md`,
  dhis2Guide: `${repo}/blob/main/docs/dhis2-indicator-push.md`,
  // TODO: tag a release in the app repo; it has no tags yet.
  releaseTag: "v1.2.0",
  // TODO: replace with the Play Store listing once Google approves it. Null shows "coming soon".
  playStoreUrl: null as string | null,
  androidMin: "Android 8.0 (Oreo) or newer",
  appVersion: "1.3.11",
  mobileRelease: `${mobileReleases}/tag/v1.3.11`,
  // APKs attached to the mobile repo's GitHub release, built with
  // `flutter build apk --release --split-per-abi --target-platform android-arm,android-arm64`.
  // TODO: signed with the build machine's debug key; switch to a release key before the Play Store listing.
  apks: [
    {
      abi: "arm64",
      label: "Most phones (64-bit)",
      href: `${mobileReleases}/download/v1.3.11/smart-commr-1.3.11-arm64.apk`,
      size: "30 MB",
      sha256: "7c79837c3b1e661b1b38b7dbc445ee83034cbd0638dbb209e5b5a5226537a411",
    },
    {
      abi: "arm32",
      label: "Older phones (32-bit)",
      href: `${mobileReleases}/download/v1.3.11/smart-commr-1.3.11-arm32.apk`,
      size: "26 MB",
      sha256: "5269d9162f8f105c2225f33fec1a8378a9a493b85a75fdc9ac439c7e7dbb10c1",
    },
  ],
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/framework", label: "Framework" },
  { href: "/get-started", label: "Get started" },
  { href: "/guides", label: "Guides" },
  { href: "/academy", label: "Academy" },
  { href: "/download", label: "Download" },
  { href: "/releases", label: "Releases" },
  { href: "/contribute", label: "Contribute" },
  { href: "/support", label: "Support" },
] as const;
