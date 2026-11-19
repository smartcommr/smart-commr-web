import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Database, Mail, Plug } from "lucide-react";
import { Container, PageHero } from "@/components/ui/section";
import { CodeBlock } from "@/components/ui/code-block";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Reveal } from "@/components/ui/reveal";
import { SetupTabs } from "@/components/site/setup-tabs";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Get started",
  description: "Try SMART CoMM-R on your laptop in minutes, deploy it to a server for your programme, and connect the mobile app.",
};

const steps = (items: string[]) => (
  <ol className="space-y-4">
    {items.map((s, i) => (
      <li key={i} className="flex gap-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-sm font-bold text-teal">{i + 1}</span>
        <span className="pt-1 text-ink" dangerouslySetInnerHTML={{ __html: s }} />
      </li>
    ))}
  </ol>
);

const sizing = [
  ["Standard", "2", "4 GB", "40 GB"],
  ["With report drafting", "2–4", "12 GB", "60 GB"],
  ["With sheet reading", "4 + GPU", "16 GB", "80 GB"],
];

const guides = [
  { icon: Database, title: "Backup and restore", text: "Nightly database and media backups, and how to restore them.", href: `${site.deploymentGuide}#6-backup-and-restore` },
  { icon: BookOpen, title: "Upgrades and rollback", text: "Move to a new release safely, and step back if needed.", href: `${site.deploymentGuide}#7-upgrades-rollback-operations` },
  { icon: Mail, title: "Email that lands", text: "The bundled mail server, DKIM, and staying out of spam.", href: `${site.deploymentGuide}#10-email-the-bundled-mail-server-and-staying-out-of-spam` },
  { icon: Plug, title: "DHIS2", text: "Send approved indicators to DHIS2 every day.", href: site.dhis2Guide },
];

export default function GetStartedPage() {
  return (
    <>
      <PageHero eyebrow="Get started" title="Running in Minutes. In Production by Afternoon." lede="Try SMART CoMM-R on your laptop, put it on a server for your programme, then connect the phones." />
      <section className="py-16 sm:py-24">
        <Container>
          <SetupTabs
            tabs={[
              {
                id: "local",
                label: "Try it locally",
                icon: "laptop",
                body: (
                  <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr]">
                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">The full stack on your machine.</h2>
                      <p className="mt-3 text-ink-2">You need Docker and Git. This starts the web app, database, file storage and background workers.</p>
                      <p className="mt-6 rounded-xl bg-mist p-4 text-[15px] text-ink-2">
                        Prefer running it without Docker? You&apos;ll need Python 3.12 and Node 20. The{" "}
                        <a className="font-semibold text-blue underline" href={`${site.repo}#quick-start`} target="_blank" rel="noopener">README</a> covers both.
                      </p>
                    </div>
                    <CodeBlock title="Terminal" code={`$ git clone ${site.repo}.git\n$ cd smart_comm-r\n$ cp envs/.env.example envs/.env\n$ make docker-dev\n# open http://localhost:5173`} />
                  </div>
                ),
              },
              {
                id: "prod",
                label: "Deploy to a server",
                icon: "server",
                body: (
                  <div className="grid gap-10 lg:grid-cols-[1fr_1.25fr]">
                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">One Linux server for your programme.</h2>
                      <div className="mt-6">
                        {steps([
                          "Get a Linux server (Ubuntu 22.04 or 24.04) with ports 80 and 443 open.",
                          "Point two DNS names at it: one for the app, one for media.",
                          "Clone a tagged release, generate secrets, and fill in your domain.",
                          "Start it. HTTPS certificates are fetched automatically.",
                          "Load the reference data and create the first admin.",
                        ])}
                      </div>
                      <table className="mt-8 w-full text-left text-[15px]">
                        <caption className="mb-2 text-left text-sm font-semibold text-ink-2">Server sizing</caption>
                        <thead>
                          <tr className="border-b border-line text-ink-2">
                            {["Setup", "CPU", "RAM", "Disk"].map((h) => <th key={h} className="py-2.5 pr-3 font-semibold">{h}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {sizing.map((r) => (
                            <tr key={r[0]} className="border-b border-line">
                              {r.map((c, i) => <td key={i} className="py-2.5 pr-3">{c}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <CodeBlock
                      title="On the server"
                      code={`$ git clone ${site.repo}.git /opt/commr\n$ cd /opt/commr && git checkout ${site.releaseTag}\n$ cp envs/.env.example envs/.env\n$ python3 scripts/generate_secrets.py\n$ nano envs/.env  # DOMAIN, MEDIA_DOMAIN, email\n$ docker compose -f docker-compose.prod.yml up -d --build\n$ docker compose -f docker-compose.prod.yml exec web python manage.py seed_geo\n$ docker compose -f docker-compose.prod.yml exec web python manage.py createsuperuser`}
                    />
                  </div>
                ),
              },
              {
                id: "mobile",
                label: "Set up the mobile app",
                icon: "phone",
                body: (
                  <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.25fr]">
                    <div>
                      <h2 className="text-2xl font-extrabold text-navy">Five minutes per phone, once.</h2>
                      <div className="mt-6">
                        {steps([
                          'Install the Android app from the <a class="font-semibold text-blue underline" href="/download">download page</a>.',
                          "Enter your server's address, for example <code class=\"rounded bg-canvas px-1.5 py-0.5 font-mono text-sm\">commr.yourorg.org</code>.",
                          "Sign in with the account your admin created for you.",
                          "Let the phone download your forms and communities. This happens once.",
                          "Create a 4-digit PIN. From then on, the app opens without signal.",
                        ])}
                      </div>
                      <p className="mt-6 rounded-xl bg-mist p-4 text-[15px] text-ink-2">Admins create field accounts and assign them to projects on the web app first.</p>
                    </div>
                    <div className="flex justify-center gap-4 overflow-hidden">
                      <PhoneFrame screen="server-setup" title="Server setup" scale={0.5} />
                      <PhoneFrame screen="device-download" title="Device download" scale={0.5} className="hidden sm:block" />
                      <PhoneFrame screen="pin-create" title="Create PIN" scale={0.5} className="hidden md:block" />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </Container>
      </section>
      <section className="border-t border-line bg-white py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-navy">Run It Well.</h2>
          <p className="mt-3 max-w-[60ch] text-ink-2">The full deployment guide covers everything after day one. These are the parts people ask about most.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.06}>
                <a href={g.href} target="_blank" rel="noopener" className="group flex h-full flex-col rounded-2xl border border-line p-6 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-[0_24px_50px_-30px_rgb(33_41_92/0.45)]">
                  <g.icon className="size-6 text-teal" aria-hidden="true" />
                  <h3 className="mt-4 flex items-center gap-1 font-bold text-navy">
                    {g.title} <ArrowUpRight className="size-4 opacity-50 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </h3>
                  <p className="mt-1.5 text-[15px] text-ink-2">{g.text}</p>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-ink-2">
            Using the platform day to day? Read the <Link href="/guides" className="font-semibold text-blue underline">user guides</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
