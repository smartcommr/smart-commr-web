import { Cpu, Gauge, Scale, ShieldCheck, Sparkles, WifiOff } from "lucide-react";
import { Container, Eyebrow, H2, Lede } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ArchDiagram } from "./arch-diagram";

const facts = [
  { icon: WifiOff, title: "Works Offline", text: "A PIN opens the app with no signal. Records wait on the phone and send themselves later." },
  { icon: ShieldCheck, title: "Data Stays Home", text: "Nothing leaves your server, which helps with Nigeria's NDPA 2023 for community health data." },
  { icon: Cpu, title: "Light on Hardware", text: "One Linux server with 2 CPUs, 4 GB RAM and 40 GB disk runs everything." },
  { icon: Gauge, title: "Repeatable Scoring", text: "Needs are ranked the same way in every community, so decisions are easy to explain." },
  { icon: Sparkles, title: "Optional AI", text: "Draft reports or read photographed attendance sheets, on your own server." },
  { icon: Scale, title: "Apache-2.0", text: "Free to use, change and redistribute. Every dependency is checked for a compatible licence." },
];

export function OneServer() {
  return (
    <section id="how" aria-labelledby="how-h" className="bg-[#f6f8fa] py-24 sm:py-32">
      <Container>
        <Reveal>
          <Eyebrow>Self-hosting</Eyebrow>
          <H2 id="how-h">One Server. Everything on It.</H2>
          <Lede>No cloud accounts and no subscription. Each organization runs its own copy, the phones talk to your server, and your server keeps all the data. If you use DHIS2, approved figures go there too.</Lede>
        </Reveal>
        <ArchDiagram />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(33_41_92/0.45)]">
                <span className="grid size-11 place-items-center rounded-xl bg-mist text-teal">
                  <f.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{f.title}</h3>
                <p className="mt-1.5 text-ink-2">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
