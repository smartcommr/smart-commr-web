"use client";

import { motion } from "motion/react";
import { Container, Eyebrow, H2, Lede } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { title: "Captured in the Field", text: "A field worker fills in a tool on the phone. No signal needed.", chip: "pending", label: "Pending" },
  { title: "Synced to Your Server", text: "The phone sends it the next time it connects, with photos and GPS.", chip: "synced", label: "Synced" },
  { title: "Reviewed", text: "A supervisor approves it, or sends it back with a note on what to fix.", chip: "attention", label: "Needs attention" },
  { title: "Reported", text: "Approved figures feed weekly and monthly reports, and DHIS2 if you use it.", chip: "approved", label: "Approved" },
];

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-h" className="bg-white pb-24 pt-44 sm:pb-32 sm:pt-48">
      <Container>
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
          <H2 id="journey-h">From a Field Visit to a Donor Report.</H2>
          <Lede>Every record follows the same path, and everyone can see where it is.</Lede>
        </Reveal>
        <div className="relative mt-16">
          {/* Track that fills as the section scrolls into view. */}
          <div aria-hidden="true" className="absolute left-[18px] right-[18px] top-[18px] hidden h-0.5 bg-line lg:block">
            <motion.div className="h-full origin-left bg-gradient-to-r from-gold via-teal to-[#2f7d4f]" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-120px" }} transition={{ duration: 1.6, ease: "easeInOut" }} />
          </div>
          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.35 }}
              >
                <span className="relative z-10 mb-5 grid size-9 place-items-center rounded-full bg-navy text-[15px] font-bold text-white ring-8 ring-white">{i + 1}</span>
                <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 text-ink-2">{s.text}</p>
                <span className={`chip chip-${s.chip} mt-4`}>{s.label}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
