import type { Metadata } from "next";
import { ArrowRight, BookOpen, CircleHelp, ClipboardCheck, GraduationCap, Presentation, Workflow } from "lucide-react";
import { Container, Eyebrow, H2, Lede, PageHero } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Academy",
  description: "Free, step-by-step SMART CoMM-R training for field workers, supervisors, programme managers and administrators, on the web and the phone.",
};

// The manual is a self-contained page in public/academy/manual; links into it use its #lesson ids.
const manual = "/academy/manual";

const duration = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`);

const tracks = [
  {
    role: "Field worker",
    color: "#1c7293",
    who: "Community mobilizers who capture data on the phone app, online or offline.",
    lessons: ["Set up the app on your phone", "Map a new community", "Work offline and send your data", "Fix a form your supervisor returned"],
    count: 9,
    mins: 115,
    start: "f-setup",
  },
  {
    role: "Supervisor / Reviewer",
    color: "#6b4fa3",
    who: "Check what the field sends, approve it or ask for a fix, and run supervision visits.",
    lessons: ["Sign in to the web platform", "Review what the field sends", "Read a community's records", "Supervision visits and trackers"],
    count: 5,
    mins: 60,
    start: "s-signin",
  },
  {
    role: "Programme manager / M&E",
    color: "#c27a12",
    who: "Plan campaigns, read dashboards, write and sign off reports, manage payment sheets.",
    lessons: ["Home and dashboards", "Plan a campaign with a DIP", "Write and sign off reports", "Manage payment sheets"],
    count: 6,
    mins: 100,
    start: "p-dash",
  },
  {
    role: "System administrator",
    color: "#b23a48",
    who: "Set up the organization, users, roles, projects, reference data and forms.",
    lessons: ["Set up a new instance, in order", "Add users and give them access", "Reference data", "Forms and scoring weights"],
    count: 8,
    mins: 95,
    start: "a-order",
  },
];

const extras = [
  { icon: Workflow, title: "How a record flows", text: "From the phone to an approved dashboard figure, and who touches it on the way.", href: `${manual}#flow` },
  { icon: ClipboardCheck, title: "Check yourself", text: "A short quiz at the end of every track, with the reason behind each answer.", href: `${manual}#quiz-field` },
  { icon: CircleHelp, title: "Questions & glossary", text: "Answers to what trainees ask most, and every term the app uses.", href: `${manual}#faq` },
  { icon: Presentation, title: "Running a session?", text: "Trainer notes: how to plan a training day, and what to prepare.", href: `${manual}#trainer` },
];

export default function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="Academy"
        title={<>Learn <span className="whitespace-nowrap">SMART CoMM-R</span>, Step by Step.</>}
        lede="A free training manual for everyone who uses the platform, on the web and on the phone. Pick your role, follow the lessons with real screenshots, and tick them off as you go."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={manual} className={buttonClass("primary")}>
            <BookOpen className="size-5" aria-hidden="true" /> Open the training manual
          </a>
          <a href="#tracks" className={buttonClass("ghost")}>Choose your track</a>
        </div>
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-navy">
          {[
            ["28", "lessons"],
            ["4", "role tracks"],
            ["120+", "screenshots"],
            ["Free", "no sign-up"],
          ].map(([n, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="text-3xl font-extrabold tracking-[-0.02em]">
                {n} <span className="text-base font-semibold text-ink-2">{l}</span>
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section id="tracks" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <Eyebrow>Tracks</Eyebrow>
          <H2>Start With Your Role.</H2>
          <Lede>Each track takes you through the work you&apos;ll actually do, in the order you&apos;ll do it. Your progress is saved in your browser.</Lede>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {tracks.map((t, i) => (
              <li key={t.role}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <a
                    href={`${manual}#${t.start}`}
                    style={{ borderTopColor: t.color }}
                    className="group flex h-full flex-col rounded-2xl border border-t-4 border-line bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(33_41_92/0.45)]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <h3 className="text-xl font-bold text-navy">{t.role}</h3>
                      <span className="shrink-0 rounded-full bg-mist px-3 py-1 text-sm font-semibold text-navy">
                        {t.count} lessons · {duration(t.mins)}
                      </span>
                    </div>
                    <p className="mt-2 text-ink-2">{t.who}</p>
                    <ol className="mt-5 flex-1 space-y-2 text-[15px] text-ink">
                      {t.lessons.map((l, n) => (
                        <li key={l} className="flex gap-3">
                          <span className="grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold text-white" style={{ background: t.color }}>{n + 1}</span>
                          {l}
                        </li>
                      ))}
                      <li className="pl-9 text-ink-2">and {t.count - t.lessons.length} more</li>
                    </ol>
                    <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-blue">
                      Start the track <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-24">
        <Container>
          <Eyebrow>Also in the manual</Eyebrow>
          <H2>More Than Lessons.</H2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.06} className="h-full">
                <a href={e.href} className="group flex h-full flex-col rounded-2xl border border-line bg-canvas/50 p-6 transition-all hover:-translate-y-1 hover:border-teal/40 hover:bg-white">
                  <span className="grid size-11 place-items-center rounded-xl bg-mist text-teal"><e.icon className="size-5" aria-hidden="true" /></span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{e.title}</h3>
                  <p className="mt-1.5 flex-1 text-ink-2">{e.text}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="flex flex-wrap items-center gap-5 rounded-3xl bg-navy p-8 text-white">
            <GraduationCap className="size-9 text-gold" aria-hidden="true" />
            <div className="flex-1">
              <h2 className="text-xl font-bold">Training a whole team?</h2>
              <p className="mt-1 text-haze">Trainer notes help you plan the day, each lesson prints on its own, and every screenshot comes from a real training project.</p>
            </div>
            <a href={manual} className={buttonClass("gold")}>Open the manual</a>
          </div>
        </Container>
      </section>
    </>
  );
}
