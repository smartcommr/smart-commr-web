// Everything a maintainer may need to change before launch lives here.
// Placeholders are marked TODO and listed in the README.

const repo = "https://github.com/salimd10/smart_comm-r";

export const site = {
  name: "SMART CoMM-R",
  tagline: "Community mobilization, off paper and on the phone.",
  description:
    "Open-source web and mobile platform for the CoMM-R community mobilization, monitoring and reporting tools. Works offline in the field and runs on your own server.",
  // TODO: the final domain bought on Namecheap.
  url: "https://smartcommr.org",
  // TODO: real mailboxes.
  email: "hello@smartcommr.org",
  securityEmail: "security@smartcommr.org",
  supportResponse: "2 business days",
  repo,
  repoSlug: "salimd10/smart_comm-r",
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
  appVersion: "1.3.9",
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/get-started", label: "Get started" },
  { href: "/guides", label: "Guides" },
  { href: "/academy", label: "Academy" },
  { href: "/download", label: "Download" },
  { href: "/releases", label: "Releases" },
  { href: "/contribute", label: "Contribute" },
  { href: "/support", label: "Support" },
] as const;
