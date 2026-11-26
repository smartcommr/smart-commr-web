import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { site } from "@/config/site";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/about", label: "About" },
      { href: "/framework", label: "The DACR Framework" },
      { href: "/download", label: "Download the app" },
      { href: "/releases", label: "Releases" },
    ],
  },
  {
    title: "Run it",
    links: [
      { href: "/get-started", label: "Get started" },
      { href: "/guides", label: "User guides" },
      { href: "/academy", label: "Training academy" },
      { href: site.deploymentGuide, label: "Deployment guide", external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { href: "/contribute", label: "Contribute" },
      { href: "/support", label: "Support" },
      { href: site.repo, label: "GitHub", external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
      { href: `${site.repo}/blob/main/LICENSE`, label: "Apache-2.0 licence", external: true },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto bg-navy-950 text-haze">
      <div className="mx-auto grid w-[min(1160px,100%-32px)] gap-12 py-16 md:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div>
          <Link href="/" className="inline-block">
            <Logo light className="h-12" />
          </Link>
          <p className="mt-4 max-w-[32ch] text-sm leading-relaxed">Open-source tools for the CoMM-R framework. Your server, your data.</p>
          <a href={`mailto:${site.email}`} className="mt-4 inline-block text-sm font-semibold text-gold hover:underline">
            {site.email}
          </a>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-white">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  {"external" in l ? (
                    <a href={l.href} target="_blank" rel="noopener" className="hover:text-white">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="hover:text-white">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-[min(1160px,100%-32px)] flex-wrap justify-between gap-3 py-6 text-xs">
          <span>{site.name} · Open source under Apache-2.0</span>
          <span>Built by the community, for the community</span>
        </div>
      </div>
    </footer>
  );
}
