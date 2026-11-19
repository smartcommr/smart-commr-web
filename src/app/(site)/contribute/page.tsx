import type { Metadata } from "next";
import { ArrowUpRight, Bug, FileText, GitPullRequest, Languages, Lock, MessagesSquare, TestTube2 } from "lucide-react";
import { Container, PageHero } from "@/components/ui/section";
import { CodeBlock } from "@/components/ui/code-block";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/logo";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contribute",
  description: "SMART CoMM-R is Apache-2.0. Bug reports, translations, form fixes, testing and code are all welcome.",
};

const ways = [
  { icon: Bug, title: "Report a bug", text: "Tell us what happened, what you expected, and the app or server version.", href: site.newIssue, cta: "Open an issue" },
  { icon: GitPullRequest, title: "Send a fix", text: "Pick an issue, branch from main, and open a pull request. Tests run on every PR.", href: site.goodFirstIssues, cta: "Good first issues" },
  { icon: Languages, title: "Translate", text: "Help field teams work in Hausa, Yoruba, Igbo or French.", href: site.newIssue, cta: "Offer a language" },
  { icon: TestTube2, title: "Test a release", text: "Try a release on a spare phone or server and tell us what broke.", href: site.releases, cta: "See releases" },
  { icon: MessagesSquare, title: "Ask a question", text: "Not sure where to start? Ask, and someone will point the way.", href: site.discussions, cta: "Discussions" },
  { icon: FileText, title: "Improve the docs", text: "Spotted something unclear in a guide? Every page links to its source.", href: `${site.repo}/tree/main/docs`, cta: "Browse docs" },
];

export default function ContributePage() {
  return (
    <>
      <PageHero eyebrow="Contribute" title="Help Build It." lede="SMART CoMM-R is Apache-2.0 and built in the open. Bug reports, translations, form fixes, testing and code are all welcome.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.repo} target="_blank" rel="noopener" className={buttonClass("primary")}>
            <GithubIcon className="size-5" /> Source code on GitHub
          </a>
          <a href={site.contributing} target="_blank" rel="noopener" className={buttonClass("ghost")}>Contribution guide</a>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 0.08}>
                <a href={w.href} target="_blank" rel="noopener" className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_24px_50px_-30px_rgb(33_41_92/0.45)]">
                  <span className="grid size-11 place-items-center rounded-xl bg-mist text-teal"><w.icon className="size-5" aria-hidden="true" /></span>
                  <h2 className="mt-4 text-lg font-bold text-navy">{w.title}</h2>
                  <p className="mt-1.5 flex-1 text-ink-2">{w.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                    {w.cta} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-navy">Your First Pull Request.</h2>
            <p className="mt-3 text-ink-2">The web platform is Django 5 and React with TypeScript. Before you open a PR, the same checks CI runs should pass locally.</p>
            <ul className="mt-6 space-y-2 text-ink-2">
              <li>Follow the code of conduct in every issue and review.</li>
              <li>Keep each PR to one change, and say which issue it fixes.</li>
              <li>Add or update tests with the change.</li>
            </ul>
            <a href={site.codeOfConduct} target="_blank" rel="noopener" className="mt-6 inline-block font-semibold text-blue underline">Read the code of conduct</a>
          </div>
          <CodeBlock title="Before you open a PR" code={`$ make test  # pytest\n$ make lint  # black + flake8\n$ make lint-imports  # module boundaries\n$ make fe-test  # frontend tests\n$ make e2e  # Playwright + accessibility`} />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="flex flex-wrap items-center gap-5 rounded-3xl bg-navy p-8 text-white">
            <Lock className="size-8 text-gold" aria-hidden="true" />
            <div className="flex-1">
              <h2 className="text-xl font-bold">Found a security issue?</h2>
              <p className="mt-1 text-haze">Please don&apos;t open a public issue. Email {site.securityEmail} and we&apos;ll respond privately.</p>
            </div>
            <a href={`mailto:${site.securityEmail}`} className={buttonClass("gold")}>Report privately</a>
          </div>
        </Container>
      </section>
    </>
  );
}
