import type { Metadata } from "next";
import QRCode from "qrcode";
import { Download, FileCheck2, Smartphone, WifiOff, Wrench } from "lucide-react";
import { Container, PageHero } from "@/components/ui/section";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Download the app",
  description: "Download the SMART CoMM-R Android app and connect it to your organization's server.",
};

const firstRun = [
  { screen: "server-setup", title: "Connect to your server", text: "Type the address your admin gave you, for example commr.yourorg.org." },
  { screen: "device-download", title: "Download your work", text: "Forms, communities and assignments come down once, over any connection." },
  { screen: "pin-create", title: "Set a PIN", text: "A 4-digit PIN opens the app from then on, with or without signal." },
];

const why = [
  { icon: FileCheck2, title: "Check the file", text: "Each download's SHA-256 checksum is listed above, so you can confirm the file wasn't changed on the way." },
  { icon: Wrench, title: "\u201cApp not installed\u201d?", text: "The phone is probably 32-bit. Download the version for older phones instead." },
  { icon: WifiOff, title: "Built for no signal", text: "Records save on the phone and sync the next time it connects." },
];

const install = [
  "Download the APK on the phone, or copy it across from a computer.",
  "Open it from Downloads. If Android asks, allow your browser or file app to install unknown apps.",
  "Tap Install, then Open.",
  "Had an older SMART CoMM-R build from your organization? Send all its records first, then uninstall it: this version installs as a separate app.",
];

export default async function DownloadPage() {
  const target = `${site.url}/download`;
  const [main, older] = site.apks;
  const qr = await QRCode.toString(target, { type: "svg", margin: 1, color: { dark: "#21295c", light: "#ffffff" } });

  return (
    <>
      <PageHero eyebrow="Download" title="The App for Field Teams." lede={`For mobilizers and supervisors. Needs ${site.androidMin} and an account on your organization's SMART CoMM-R server.`}>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <div className="flex flex-col gap-3">
            <a href={main.href} download className={buttonClass("primary", "md", "min-h-14 px-7 text-lg")}>
              <Download className="size-5" aria-hidden="true" /> Download the APK
              <span className="text-sm font-medium text-haze">{main.size}</span>
            </a>
            <a href={older.href} download className="inline-flex items-center gap-2 text-sm font-semibold text-blue hover:text-navy">
              <Download className="size-4" aria-hidden="true" /> {older.label}? Get the 32-bit APK ({older.size})
            </a>
            <p className="text-sm text-ink-2">
              Version {site.appVersion}
              {site.playStoreUrl ? (
                <>
                  {" · "}
                  <a href={site.playStoreUrl} target="_blank" rel="noopener" className="font-semibold text-blue underline">Google Play</a>
                </>
              ) : (
                " · Google Play listing coming soon"
              )}
            </p>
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
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="flex items-center gap-3 text-3xl font-extrabold tracking-[-0.02em] text-navy">
              <Smartphone className="size-7 text-teal" aria-hidden="true" /> Installing the APK.
            </h2>
            <ol className="mt-6 space-y-4">
              {install.map((step, i) => (
                <li key={step} className="flex gap-4 text-ink-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 rounded-2xl border border-line bg-canvas p-6">
            <h3 className="font-bold text-navy">
              Files for version {site.appVersion}{" "}
              <a href={site.mobileRelease} target="_blank" rel="noopener" className="text-sm font-semibold text-blue underline">on GitHub</a>
            </h3>
            <ul className="mt-4 space-y-4">
              {site.apks.map((a) => (
                <li key={a.abi}>
                  <a href={a.href} download className="font-semibold text-blue underline">{a.href.split("/").pop()}</a>
                  <span className="text-ink-2"> · {a.label} · {a.size}</span>
                  <code tabIndex={0} className="mt-1 block overflow-x-auto rounded-lg bg-white px-3 py-2 font-mono text-xs text-ink">SHA-256 {a.sha256}</code>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-6 md:grid-cols-3">
          {why.map((w) => (
            <div key={w.title} className="rounded-2xl border border-line bg-white p-6">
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
