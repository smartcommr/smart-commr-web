import type { Metadata } from "next";
import Link from "next/link";
import { Bug, Clock, LifeBuoy, Lock, Mail } from "lucide-react";
import { Container, PageHero } from "@/components/ui/section";
import { ContactForm } from "@/components/site/contact-form";
import { Faq } from "@/components/site/faq";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with the SMART CoMM-R app, a deployment, or a partnership. FAQ, known issues and how to reach the help desk.",
};

const faq = [
  { q: "Does the app work without signal?", a: "Yes. After the first sign-in and download, a 4-digit PIN opens the app with no signal. Records are saved on the phone and sent the next time it connects." },
  { q: "Where is our data stored?", a: "On your organization's own server. SMART CoMM-R has no central cloud: each organization runs its own copy, and the phones only talk to that server." },
  { q: "Which phones are supported?", a: `Android phones running ${site.androidMin}. A phone with GPS and a camera gets the most out of the field tools.` },
  { q: "A record was sent back to me. What do I do?", a: "Open My Work on the phone. Records marked Needs attention show the supervisor's note. Fix what it says and submit again." },
  { q: "Does it cost anything?", a: "The software is free under the Apache-2.0 licence. You pay only for the server you run it on, and any support you choose to buy." },
  { q: "Can we change the forms?", a: "Yes. Forms are published as versioned schemas on your server, so you can adapt them without changing the app. A new version never changes records already captured." },
  { q: "Can it send figures to DHIS2?", a: "Yes. Approved figures can be pushed to DHIS2 every day through the bundled middleware. Unapproved records never leave the review queue." },
];


export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title="Help When You Need It." lede={`Stuck on a form, a sync, or a deployment? Check the answers below, or write to the help desk. We reply within ${site.supportResponse}.`}>
        <div className="mt-8 flex flex-wrap gap-3 text-[15px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-navy shadow-sm"><Clock className="size-4 text-teal" aria-hidden="true" /> First reply within {site.supportResponse}</span>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-navy shadow-sm hover:text-blue"><Mail className="size-4 text-teal" aria-hidden="true" /> {site.email}</a>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-navy"><LifeBuoy className="size-6 text-teal" aria-hidden="true" /> Common Questions</h2>
            <div className="mt-6"><Faq items={faq} /></div>
            <h2 className="mt-14 text-2xl font-extrabold text-navy">Known Issues</h2>
            <p className="mt-4 rounded-xl border-l-4 border-gold bg-white p-4 text-ink-2">
              Known problems and their fixes are tracked in public on GitHub.{" "}
              <a href={`${site.issues}?q=is%3Aissue+is%3Aopen+label%3Abug`} target="_blank" rel="noopener" className="font-semibold text-blue underline">See open bugs</a>.
            </p>
            <p className="mt-6 text-ink-2">
              Found something else? <a href={site.newIssue} target="_blank" rel="noopener" className="font-semibold text-blue underline">Report it on GitHub</a>, or see the <Link href="/guides" className="font-semibold text-blue underline">user guides</Link>.
            </p>
          </div>
          <div>
            <div id="contact" className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-[0_30px_70px_-40px_rgb(33_41_92/0.45)] sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy">Write to the Help Desk.</h2>
              <p className="mt-2 text-ink-2">Questions about the app, a deployment, a pilot or a partnership.</p>
              <div className="mt-6"><ContactForm /></div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <a href={`mailto:${site.securityEmail}`} className="rounded-2xl bg-navy p-5 text-white hover:bg-navy-800">
                <Lock className="size-5 text-gold" aria-hidden="true" />
                <b className="mt-3 block">Security issue?</b>
                <span className="text-sm text-haze">Report privately to {site.securityEmail}. Please don&apos;t open a public issue.</span>
              </a>
              <a href={site.newIssue} target="_blank" rel="noopener" className="rounded-2xl bg-white p-5 ring-1 ring-line hover:ring-teal/40">
                <Bug className="size-5 text-teal" aria-hidden="true" />
                <b className="mt-3 block text-navy">Found a bug?</b>
                <span className="text-sm text-ink-2">Open an issue on GitHub so it&apos;s tracked in public.</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
