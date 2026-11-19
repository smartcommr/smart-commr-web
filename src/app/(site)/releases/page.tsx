import type { Metadata } from "next";
import { ArrowUpRight, Rocket, Tag } from "lucide-react";
import { Container, PageHero } from "@/components/ui/section";
import { buttonClass } from "@/components/ui/button";
import { getReleases } from "@/lib/github";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Releases",
  description: "SMART CoMM-R version history and release notes, straight from GitHub.",
};

const fmt = (iso: string) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "");

export default async function ReleasesPage() {
  const releases = await getReleases();

  return (
    <>
      <PageHero eyebrow="Releases and news" title="What's New." lede="Every version of the platform and the app, with its release notes. Pulled from GitHub and refreshed every hour." />
      <section className="py-16 sm:py-24">
        <Container className="max-w-[860px]">
          {releases.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-navy/25 bg-white p-10 text-center">
              <Rocket className="mx-auto size-10 text-gold" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-extrabold text-navy">The first public release is on its way.</h2>
              <p className="mx-auto mt-2 max-w-[48ch] text-ink-2">Release notes will appear here as soon as a version is tagged on GitHub. Until then, the code on the main branch is the latest.</p>
              <a href={site.releases} target="_blank" rel="noopener" className={buttonClass("ghost", "md", "mt-6")}>Watch releases on GitHub</a>
            </div>
          ) : (
            <ol className="relative space-y-10 border-l-2 border-line pl-8">
              {releases.map((r, i) => (
                <li key={r.id} className="relative">
                  <span className={`absolute -left-[42px] top-1 grid size-5 place-items-center rounded-full ring-4 ring-canvas ${i === 0 ? "bg-gold" : "bg-navy"}`} aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-extrabold text-navy">{r.name}</h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-0.5 font-mono text-xs text-teal"><Tag className="size-3" aria-hidden="true" />{r.tag}</span>
                    {i === 0 && <span className="chip chip-approved">Latest</span>}
                    {r.prerelease && <span className="chip chip-pending">Pre-release</span>}
                  </div>
                  <p className="mt-1 text-sm text-ink-2">{fmt(r.date)}</p>
                  {r.body && <div className="mt-4 max-h-72 overflow-hidden whitespace-pre-line rounded-2xl border border-line bg-white p-5 text-[15px] text-ink-2 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">{r.body}</div>}
                  <a href={r.url} target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                    Full notes and downloads <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>
    </>
  );
}
