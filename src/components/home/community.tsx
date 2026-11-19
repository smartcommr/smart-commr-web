import Link from "next/link";
import { Code2, Globe2, Users } from "lucide-react";
import { Container, Eyebrow, H2, Lede } from "@/components/ui/section";
import { buttonClass } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const groups = [
  { icon: Users, title: "Field teams", text: "Mobilizers and supervisors who tell us what works under a tree with no signal, and what doesn't." },
  { icon: Globe2, title: "Implementers", text: "Programmes that run their own server, adapt the forms, and share what they learn." },
  { icon: Code2, title: "Contributors", text: "Developers, translators and testers who fix, improve and extend it in the open." },
];

export function Community() {
  return (
    <section id="community" aria-labelledby="community-h" className="pb-24 pt-4 sm:pb-32">
      <Container>
        <Reveal>
          <Eyebrow>Community</Eyebrow>
          <H2 id="community-h">Built by the Community, for the Community.</H2>
          <Lede>No company owns SMART CoMM-R. It is shaped by the people who use it, and anyone can run it, change it and share it.</Lede>
        </Reveal>
        <div className="mt-12 grid border-t border-line sm:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title} className="border-b border-line py-7 pr-7">
              <g.icon className="size-6 text-teal" aria-hidden="true" />
              <b className="mt-3 block text-xl text-navy">{g.title}</b>
              <span className="mt-1 block text-ink-2">{g.text}</span>
            </div>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-mist to-[#fdf6ea] p-8">
            <div>
              <h3 className="text-xl font-bold text-navy">Running a Mobilization Programme?</h3>
              <Lede className="mt-1 text-base">Set up your own copy, adapt it to your forms, and tell the community how it went.</Lede>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contribute" className={buttonClass("primary")}>Get involved</Link>
              <Link href="/support#contact" className={buttonClass("ghost")}>Ask a question</Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
