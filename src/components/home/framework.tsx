import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, Eyebrow, H2, Lede } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import diagram from "@/assets/dacr-framework.webp";

const parts = [
  { name: "Mobilization", tagline: "Engage · Empower · Activate", color: "#1f4e8c" },
  { name: "Monitoring", tagline: "Track · Measure · Learn", color: "#1b7f7a" },
  { name: "Reporting", tagline: "Document · Share · Improve", color: "#c4452d" },
];

// A summary of /framework; the full wording lives there.
export function Framework() {
  return (
    <section aria-labelledby="framework-h" className="border-y border-line bg-white py-24 sm:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>The DACR Framework</Eyebrow>
          <H2 id="framework-h">Built on a Framework, Not Just Forms.</H2>
          <Lede>
            SMART CoMM-R is the digital toolkit of the DACR Framework for Community Mobilization, Monitoring and Reporting. Three components work through four phases (Entry, Planning, Implementation and Transition) with the community at the centre of everything.
          </Lede>
          <ul className="mt-8 grid gap-3">
            {parts.map((p) => (
              <li key={p.name} className="flex flex-wrap items-baseline gap-x-3 border-l-4 pl-4" style={{ borderColor: p.color }}>
                <span className="text-lg font-bold text-navy">{p.name}</span>
                <span className="text-sm font-semibold" style={{ color: p.color }}>{p.tagline}</span>
              </li>
            ))}
          </ul>
          <Link href="/framework" className={buttonClass("primary", "md", "mt-10")}>
            Explore the framework <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <Link href="/framework" className="block rounded-3xl border border-line bg-white p-3 shadow-[0_30px_60px_-30px_rgb(33_41_92/0.35)] transition-transform hover:-translate-y-1">
            <Image
              src={diagram}
              alt="The DACR Framework: Mobilization, Monitoring and Reporting surrounding a four-phase funnel of Entry, Planning, Implementation and Transition, with the community at the centre and the values Collaboration, Accountability, Innovation and Sustainability beneath."
              sizes="(min-width: 1024px) 580px, 100vw"
              className="h-auto w-full rounded-2xl"
            />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
