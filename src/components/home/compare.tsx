import { Check, X } from "lucide-react";
import { Container, Eyebrow, H2, Lede } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const rows = [
  ["Field capture", "A mapping sheet filled in under a tree, re-keyed days later at the office, or lost on the way.", "Captured on the phone with GPS and photos, saved on the device, and sent the next time there's signal."],
  ["Ranking needs", "Needs are prioritized by whoever argues best in the room.", "Every community's needs get the same scoring, so the shortlist is repeatable and explainable."],
  ["Review", "Corrections travel back by phone call, and nobody is sure which copy is current.", "Supervisors approve or send back each record. Field workers see exactly what needs fixing."],
  ["Reporting", "Weekly and monthly reports restate numbers copied from other sheets by hand.", "Reports draw from approved records, and every figure links back to the visit that produced it."],
] as const;

export function Compare() {
  return (
    <section aria-labelledby="change-h" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <Eyebrow>What changes</Eyebrow>
          <H2 id="change-h">The Same Tools Your Teams Already Know, Without the Retyping.</H2>
          <Lede>CoMM-R is a proven method. The paperwork around it is what costs time.</Lede>
        </Reveal>
        <div className="mt-14 grid gap-5">
          {rows.map(([topic, paper, app], i) => (
            <Reveal key={topic} delay={i * 0.06}>
              <div className="grid gap-4 rounded-2xl border border-line bg-white p-6 shadow-[0_1px_0_#e4e8ee] transition-shadow hover:shadow-[0_20px_50px_-30px_rgb(33_41_92/0.45)] md:grid-cols-[200px_1fr_1fr] md:items-center md:gap-8 md:p-7">
                <h3 className="text-lg font-bold text-navy">{topic}</h3>
                <p className="flex gap-3 text-ink-2">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#fbe4e1] text-[#a52c22]" aria-hidden="true">
                    <X className="size-3.5" />
                  </span>
                  <span>
                    <span className="sr-only">On paper: </span>
                    {paper}
                  </span>
                </p>
                <p className="flex gap-3 text-ink">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#dcf2e5] text-[#226b41]" aria-hidden="true">
                    <Check className="size-3.5" />
                  </span>
                  <span>
                    <span className="sr-only">With SMART CoMM-R: </span>
                    {app}
                  </span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
