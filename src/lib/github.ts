import { cacheLife } from "next/cache";
import { site } from "@/config/site";

export type Release = { id: number; name: string; tag: string; url: string; date: string; body: string; prerelease: boolean };

// Releases from the app repo, cached for an hour. Returns [] if GitHub is unreachable
// or the repo has no releases yet, so the page shows its empty state instead of failing.
export async function getReleases(): Promise<Release[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://api.github.com/repos/${site.repoSlug}/releases?per_page=20`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "smart-commr-web" },
    });
    if (!res.ok) return [];
    const data: { id: number; name: string | null; tag_name: string; html_url: string; published_at: string | null; body: string | null; prerelease: boolean; draft: boolean }[] = await res.json();
    return data
      .filter((r) => !r.draft)
      .map((r) => ({ id: r.id, name: r.name || r.tag_name, tag: r.tag_name, url: r.html_url, date: r.published_at ?? "", body: r.body ?? "", prerelease: r.prerelease }));
  } catch {
    return [];
  }
}
