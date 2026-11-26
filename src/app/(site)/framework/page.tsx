import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardList, DoorOpen, FileBarChart, Handshake, HeartHandshake, Lightbulb, Maximize2, Megaphone, RefreshCw, Search, Settings, ShieldCheck } from "lucide-react";
import { Container, Eyebrow, H2, Lede, PageHero } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import diagram from "@/assets/dacr-framework.webp";

export const metadata: Metadata = {
  title: "The DACR Framework",
  description: "The DACR Framework for Community Mobilization, Monitoring and Reporting: three components, four phases, and the community at the centre. SMART CoMM-R is its digital toolkit.",
};

// Wording follows the app's own framework page (frontend/src/features/framework/FrameworkPage.tsx in the app repo),
// which transcribes the framework document; keep the two in step rather than paraphrasing here.
// Colours match the diagram so each card reads as the same part of the picture.
const components = [
  {
    name: "Mobilization",
    tagline: "Engage · Empower · Activate",
    icon: Megaphone,
    color: "#1f4e8c",
    body: "Outlines a standard process and protocol for engaging, strengthening and empowering communities, their stakeholders and structures, using standard tools and approaches to enhance participation and promote ownership and sustainability.",
  },
  {
    name: "Monitoring",
    tagline: "Track · Measure · Learn",
    icon: Search,
    color: "#1b7f7a",
    body: "Outlines approaches and standards focused on tracking activities, measuring performance, and learning from real-time field data.",
  },
  {
    name: "Reporting",
    tagline: "Document · Share · Improve",
    icon: FileBarChart,
    color: "#c4452d",
    body: "Outlines approaches and standards that support the process, documentation, analysis, sharing, and continuous improvement of program activities and outcomes.",
  },
];

const phases = [
  {
    name: "Entry",
    tagline: "Introduce · Gain Access · Build Trust",
    icon: DoorOpen,
    color: "#2f5fa7",
    body: "Program teams engage key community stakeholders for program buy-in, participation, ownership and support, using a set of standard tools.",
  },
  {
    name: "Planning",
    tagline: "Assess · Prioritize · Plan Together",
    icon: ClipboardList,
    color: "#1b7f7a",
    body: "Identifying target communities, mapping households, setting mobilization targets, selecting communication channels, and preparing work plans while adhering to standard protocols and tools.",
  },
  {
    name: "Implementation",
    tagline: "Act · Facilitate · Deliver",
    icon: Settings,
    color: "#8a5800",
    body: "Prevention and response activities (household visits, community meetings, sensitization sessions, demand-generation activities and other community engagement interventions), supported by real-time data collection and reporting.",
  },
  {
    name: "Transition",
    tagline: "Handover · Sustain · Scale",
    icon: RefreshCw,
    color: "#7a4fae",
    body: "Performance review, documentation of lessons learned, feedback collection, and the handover of responsibilities to local structures where appropriate.",
  },
];

const values = [
  {
    name: "Collaboration",
    tagline: "Together we achieve",
    icon: Handshake,
    color: "#1f4e8c",
  },
  {
    name: "Accountability",
    tagline: "We own results",
    icon: ShieldCheck,
    color: "#1b7f7a",
  },
  {
    name: "Innovation",
    tagline: "Smarter ways",
    icon: Lightbulb,
    color: "#8a5800",
  },
  {
    name: "Sustainability",
    tagline: "Lasting impact",
    icon: HeartHandshake,
    color: "#7a4fae",
  },
];

const theoryOfChange = [
  {
    lead: "If",
    text: "a user-friendly, acceptable SMART CoMM-R equipped with a GIS-enabled toolkit is used to plan, implement, monitor and report polio programs,",
  },
  {
    lead: "And",
    text: "it is used more effectively and consistently, with minimal support and accountability,",
  },
  {
    lead: "Then",
    text: "we will have improved (higher quality) community mobilization, increased vaccine uptake and reduced zero-dose children in Nigeria.",
  },
];

const results = [
  {
    level: "Outputs",
    text: "Change in the internal systems, skills and approaches for mobilization, monitoring and reporting using SMART tools.",
  },
  {
    level: "Outcomes",
    text: "Improved effectiveness, efficiency, quality, performance and uptake of vaccines.",
  },
  {
    level: "Impact",
    text: "Improved health and reduced zero-dose in Nigeria.",
  },
];

export default function FrameworkPage() {
  return (
    <>
      <PageHero
        eyebrow="Framework"
        title="The DACR Framework."
        lede="The David Akpan's Community Mobilization, Monitoring and Reporting Framework: a step-by-step, interconnected guide for meaningful and sustainable community work. SMART CoMM-R is its digital toolkit."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <figure>
            <a
              href={diagram.src}
              target="_blank"
              rel="noopener"
              className="block rounded-3xl border border-line bg-white p-3 shadow-[0_30px_60px_-30px_rgb(33_41_92/0.35)] transition-transform hover:-translate-y-1"
            >
              <Image
                src={diagram}
                alt="The DACR Framework: Mobilization, Monitoring and Reporting surrounding a four-phase funnel of Entry, Planning, Implementation and Transition, with the community at the centre and the values Collaboration, Accountability, Innovation and Sustainability beneath."
                sizes="(min-width: 1024px) 580px, 100vw"
                priority
                className="h-auto w-full rounded-2xl"
              />
            </a>
            <figcaption className="mt-3 text-center">
              <a href={diagram.src} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline">
                View full size <Maximize2 className="size-3.5" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
          <div>
            <Eyebrow>At a glance</Eyebrow>
            <H2>The Community Sits at the Centre.</H2>
            <p className="mt-4 text-lg text-ink-2">
              A structured, organized and standard framework that provides a step-by-step interconnected guide for meaningful and sustainable community mobilization, monitoring and reporting of
              program interventions spanning health, education, food security, livelihood, peacebuilding and more.
            </p>
            <p className="mt-4 text-lg text-ink-2">
              It serves as an operational blueprint for frontline workers, community mobilizers, supervisors, program managers, government stakeholders and partners, to ensure that community-focused
              programs are implemented in a result-oriented and sustainable manner.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white py-16 sm:py-24">
        <Container>
          <Eyebrow>Three components</Eyebrow>
          <H2>Mobilize, Monitor, Report.</H2>
          <Lede>The framework is built around three interconnected components.</Lede>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {components.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-t-4 border-line bg-canvas/40 p-6" style={{ borderTopColor: c.color }}>
                  <span className="grid size-11 place-items-center rounded-xl text-white" style={{ background: c.color }}>
                    <c.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-navy">{c.name}</h3>
                  <p className="text-sm font-semibold" style={{ color: c.color }}>
                    {c.tagline}
                  </p>
                  <p className="mt-3 text-ink-2">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Eyebrow>The implementation path</Eyebrow>
          <H2>Four Phases, One Path.</H2>
          <Lede>Each phase is enriched with a set of SMART tools that can be used independently or together across the phases, depending on the need and focus of the program.</Lede>
          <ol className="mt-12 grid gap-4">
            {phases.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={i * 0.06} y={16}>
                  <div className="flex gap-5 rounded-2xl border border-l-4 border-line bg-white p-5 sm:p-6" style={{ borderLeftColor: p.color }}>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full text-white" style={{ background: p.color }}>
                      <p.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-2">Phase {i + 1}</span>
                        <h3 className="text-xl font-bold text-navy">{p.name}</h3>
                        <span className="text-sm font-semibold" style={{ color: p.color }}>
                          {p.tagline}
                        </span>
                      </div>
                      <p className="mt-1.5 text-ink-2">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.name} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4">
                <v.icon className="size-7 shrink-0" style={{ color: v.color }} aria-hidden="true" />
                <div>
                  <p className="font-bold uppercase tracking-[0.06em]" style={{ color: v.color }}>
                    {v.name}
                  </p>
                  <p className="text-sm text-ink-2">{v.tagline}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold">What SMART CoMM-R adds</p>
            <h2 className="mt-3 max-w-[24ch] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em]">The Framework, on the Phone and the Web.</h2>
            <p className="mt-5 text-lg text-haze">
              SMART CoMM-R integrates digital tools, GIS-enabled monitoring, standardized indicators, supervision checklists and reporting dashboards. Program managers can track field activities in
              real time, spot implementation gaps quickly, and make evidence-based decisions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className={buttonClass("gold")}>
                How the software works
              </Link>
              <Link href="/academy" className={buttonClass("light")}>
                Learn the tools
              </Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold">Theory of change</p>
            <div className="mt-4 space-y-4">
              {theoryOfChange.map((t) => (
                <p key={t.lead} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-lg">
                  <span className="mr-2 font-extrabold uppercase tracking-[0.08em] text-gold">{t.lead}</span>
                  {t.text}
                </p>
              ))}
            </div>
            <dl className="mt-6 grid gap-3">
              {results.map((r) => (
                <div key={r.level} className="rounded-2xl bg-white/[0.07] px-5 py-4 sm:flex sm:gap-4">
                  <dt className="shrink-0 font-bold text-white sm:w-24">{r.level}</dt>
                  <dd className="mt-1 text-haze sm:mt-0">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
