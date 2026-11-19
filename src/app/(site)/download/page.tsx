import type { Metadata } from "next";
import QRCode from "qrcode";
import { BellRing, Download, ShieldCheck, Smartphone, WifiOff } from "lucide-react";
import { Container, PageHero } from "@/components/ui/section";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Download the app",
  description: "Install the SMART CoMM-R Android app from Google Play and connect it to your organization's server.",
};

const firstRun = [
  { screen: "server-setup", title: "Connect to your server", text: "Type the address your admin gave you, for example commr.yourorg.org." },
  { screen: "device-download", title: "Download your work", text: "Forms, communities and assignments come down once, over any connection." },
  { screen: "pin-create", title: "Set a PIN", text: "A 4-digit PIN opens the app from then on, with or without signal." },
];

const why = [
  { icon: ShieldCheck, title: "Signed and verified", text: "Every install comes from the project's own signing key through Google Play." },
  { icon: BellRing, title: "Updates on their own", text: "Phones stay on the current version, so forms always match your server." },
  { icon: WifiOff, title: "Built for no signal", text: "Records save on the phone and sync the next time it connects." },
];

export default async function DownloadPage() {
  const target = site.playStoreUrl ?? `${site.url}/download`;
  const qr = await QRCode.toString(target, { type: "svg", margin: 1, color: { dark: "#21295c", light: "#ffffff" } });

  return (
    <>
      <PageHero eyebrow="Download" title="The App for Field Teams." lede={`For mobilizers and supervisors. Needs ${site.androidMin} and an account on your organization's SMART CoMM-R server.`}>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <div className="flex flex-col gap-3">
            {site.playStoreUrl ? (
              <a href={site.playStoreUrl} target="_blank" rel="noopener" className={buttonClass("primary", "md", "min-h-14 px-7 text-lg")}>
                <Smartphone className="size-5" aria-hidden="true" /> Get it on Google Play
              </a>
            ) : (
              <span className="inline-flex min-h-14 items-center gap-3 rounded-xl border-[1.5px] border-dashed border-navy/30 bg-white/70 px-6 font-semibold text-navy">
                <Smartphone className="size-5" aria-hidden="true" /> Google Play listing coming soon
              </span>
            )}
            <a href={site.releases} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
              <Download className="size-4" aria-hidden="true" /> Or download the APK from GitHub Releases
            </a>
            <p className="text-sm text-ink-2">Current version {site.appVersion}</p>
          </div>
          <figure className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm">
            <div className="size-28" role="img" aria-label="QR code to open this download page on a phone" dangerouslySetInnerHTML={{ __html: qr }} />
            <figcaption className="max-w-[18ch] text-sm text-ink-2">
              <b className="block text-navy">Training session?</b>Scan with the phone&apos;s camera to open this page.
            </figcaption>
          </figure>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-navy">First Time on a New Phone.</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {firstRun.map((s, i) => (
              <Reveal key={s.screen} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center">
                  <PhoneFrame screen={s.screen} title={s.title} scale={0.58} />
                  <span className="mt-6 grid size-8 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-navy">{s.title}</h3>
                  <p className="mt-1.5 max-w-[30ch] text-ink-2">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-24">
        <Container className="grid gap-6 md:grid-cols-3">
          {why.map((w) => (
            <div key={w.title} className="rounded-2xl bg-canvas p-6">
              <w.icon className="size-6 text-teal" aria-hidden="true" />
              <h3 className="mt-4 font-bold text-navy">{w.title}</h3>
              <p className="mt-1.5 text-ink-2">{w.text}</p>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
