import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, CloudOff, FileCog, Fingerprint, Lock, Sparkles } from "lucide-react";
import { Container, Eyebrow, H2, PageHero } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: "SMART CoMM-R digitizes the CoMM-R framework: Community Mobilization, Monitoring and Reporting. Built by the community, for the community.",
};

const phases = [
  { name: "Entry", text: "Map settlements, stakeholders and resources; screen mobilizers." },
  { name: "Planning", text: "Assess and rank needs, analyse problems, plan the response." },
  { name: "Implementation", text: "Track activities, run campaigns, report weekly and monthly." },
  { name: "Transition", text: "Check readiness and hand the work over to the community." },
];

const principles = [
  { icon: CloudOff, title: "Offline is the default", text: "Capture writes to the phone first and syncs in the background. Days without signal lose nothing." },
  { icon: FileCog, title: "Forms are configuration", text: "Each tool is a versioned form. Changing a column needs no app release and leaves past records intact." },
  { icon: BadgeCheck, title: "Only approved data counts", text: "Dashboards, exports and DHIS2 use approved records only. Everything else is clearly labelled as unreviewed." },
  { icon: Fingerprint, title: "Every number has a source", text: "Any figure on a dashboard or in a report traces back to the visits that produced it." },
  { icon: Lock, title: "Your data stays with you", text: "Nothing leaves your server except to endpoints you configure. No third-party tracking in the platform." },
  { icon: Sparkles, title: "AI is optional", text: "Report drafting and sheet reading run on your own server, are always checked by a person, and can be switched off." },
];

const experts = [
  "Manji Rengeshwat",
  "Ojemeiri Airaoje",
  "Munzali Garba",
  "Komolafe Ifeoluwa",
  "Dr. Abdullahi Maiwada",
  "Maryam Umar Jalo",
  "Ishaq Usman",
  "Loveth Metiboba",
  "Ruth Nkem",
  "Moshood Isah",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="The CoMM-R Method, Made Digital."
        lede="CoMM-R (Community Mobilization, Monitoring and Reporting) is a proven, paper-based method for community mobilization in Nigeria. SMART CoMM-R puts its tools on the phone and the web, without changing the method."
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <Eyebrow>The framework</Eyebrow>
            <H2>About 32 Tools, Four Phases.</H2>
            <p className="mt-4 text-lg text-ink-2">
              Civil-society field workers, supervisors and programme managers use the CoMM-R tools across a programme&apos;s life. On paper and in spreadsheets, that meant re-typing sheets, ranking needs by argument, and reports that couldn&apos;t show where their numbers came from.
            </p>
            <Link href="/framework" className="mt-5 inline-flex font-semibold text-blue hover:underline">Read the DACR Framework →</Link>
          </Reveal>
          <ol className="relative grid gap-4">
            {phases.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={i * 0.08} className="flex gap-5 rounded-2xl border border-line bg-white p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy font-extrabold text-gold">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-navy">{p.name}</h3>
                    <p className="mt-0.5 text-ink-2">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white sm:py-24">
        <Container>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold">How it&apos;s built</p>
          <h2 className="mt-3 max-w-[24ch] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em]">Six Principles the Software Keeps.</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                  <p.icon className="size-6 text-gold" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                  <p className="mt-1.5 text-haze">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="prose-site">
            <Eyebrow>Governance and licence</Eyebrow>
            <h2 className="!mt-3">Built by the Community, for the Community.</h2>
            <p>
              SMART CoMM-R belongs to the people who use it. The code is released under the <strong>Apache-2.0</strong> licence, so any ministry, state team or NGO can run, change and share it at no licence cost. Plans, bugs and decisions are worked out in the open on GitHub, and anyone can take part.
            </p>
            <p>Each organization runs its own copy on its own server. There is no central service to sign up for, and no single point that holds everyone&apos;s data.</p>
          </div>
          <div className="prose-site">
            <Eyebrow>Roadmap</Eyebrow>
            <h2 className="!mt-3">What&apos;s Next.</h2>
            <ul>
              <li>Google Play release of the field app, signed and verified.</li>
              <li>Hausa, Yoruba, Igbo and French on this website.</li>
              <li>More community deployments, with their stories on the <Link href="/releases">releases page</Link>.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-started" className={buttonClass("primary")}>Get started</Link>
              <a href={site.repo} target="_blank" rel="noopener" className={buttonClass("ghost")}>Read the code</a>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="thanks-h" className="border-t border-line bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>Acknowledgements</Eyebrow>
            <H2 id="thanks-h">With Thanks.</H2>
            <p className="mt-4 text-lg text-ink-2">
              The SMART CoMM-R platform was made possible through the generous support of the <strong className="text-ink">Gates Foundation</strong>.
            </p>
            <p className="mt-4 text-lg text-ink-2">
              This tool was conceptualized by <strong className="text-ink">Dr. David Akpan</strong> with strategic alliance and support from <strong className="text-ink">Dr. Sam Okiror</strong>. Its development from vision to pilot was achieved by a team co-led by <strong className="text-ink">Abubakar Shehu</strong>, <strong className="text-ink">Salahudeen Sambo</strong> and <strong className="text-ink">Salim Yakub</strong>.
            </p>
          </div>
          <div>
            <p className="text-lg text-ink-2">We thank the following subject matter experts for their valuable insights, guidance, and validation throughout the design and testing phases:</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {experts.map((name) => (
                <li key={name} className="rounded-full border border-line bg-canvas/60 px-4 py-2 font-semibold text-navy">
                  {name}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l-4 border-gold pl-5 text-lg text-ink-2">
              Your collective efforts brought this innovation to reality, marking another milestone to strengthen community engagement, monitoring, and prompt decision-based reporting in health programmes.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
