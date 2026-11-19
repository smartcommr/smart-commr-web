"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Reveal } from "@/components/ui/reveal";

type Tool = [name: string, where: "Mobile" | "Web"];
const phases: { id: string; n: string; name: string; title: string; text: string; screen: string | null; tools: Tool[] }[] = [
  {
    id: "entry", n: "Phase 1", name: "Entry", title: "Get to Know the Community.", screen: "gps-acquired",
    text: "Map each settlement with GPS, record who holds influence, and screen the mobilizers who'll do the work.",
    tools: [["Community mapping", "Mobile"], ["Stakeholder mapping", "Mobile"], ["Mobilizer screening", "Mobile"], ["Resource mapping", "Mobile"], ["Government recognition", "Web"], ["Terms of reference", "Web"]],
  },
  {
    id: "plan", n: "Phase 2", name: "Planning", title: "Decide What Matters Most.", screen: "problem-tree",
    text: "Assess needs, rank them with the same scoring in every community, and trace each problem back to its root causes.",
    tools: [["Needs assessment", "Mobile"], ["Needs prioritization", "Mobile"], ["Problem tree", "Mobile"], ["Problem analysis", "Mobile"], ["Action planning", "Web"], ["Implementation plan", "Web"]],
  },
  {
    id: "impl", n: "Phase 3", name: "Implementation", title: "Do the Work, and Show It.", screen: "mywork-pending",
    text: "Field teams update the activities assigned to them, add photos, and sync when they can. Reports draw from approved records.",
    tools: [["Implementation tracker", "Mobile"], ["Activity reports", "Mobile"], ["Campaign tally", "Web"], ["Non-compliance log", "Web"], ["Weekly and monthly reports", "Web"], ["Payment sheets", "Web"]],
  },
  {
    id: "tran", n: "Phase 4", name: "Transition", title: "Hand Over to the Community.", screen: null,
    text: "Plan the exit, check the community is ready to carry on, and sign the handover on both sides.",
    tools: [["Transition road map", "Web"], ["Transition tracker", "Web"], ["Sustainability readiness", "Web"], ["Programme handover form", "Web"]],
  },
];

function WebMock() {
  return (
    <div className="flex h-[567px] w-[286px] flex-col gap-3 rounded-2xl bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]">
      <div className="font-bold text-navy">Sustainability readiness</div>
      <div className="-mt-2 text-[13px] text-ink-2">Sabon Gari, Sokoto North</div>
      <div className="mx-auto my-1 grid size-32 place-items-center rounded-full" style={{ background: "conic-gradient(#2f7d4f 0 60%, #d9932a 60% 85%, #c1362b 85% 100%)" }}>
        <div className="grid size-[88px] place-items-center rounded-full bg-white text-center text-[13px] font-bold text-navy">6 of 10 ready</div>
      </div>
      <ul className="text-[13px]">
        {[["Community ownership", "approved", "Yes"], ["Local funding", "pending", "Partly"], ["Trained volunteers", "approved", "Yes"], ["Government follow-up", "attention", "No"]].map(([k, c, v]) => (
          <li key={k} className="flex items-center justify-between border-b border-line py-1.5">
            {k} <span className={`chip chip-${c}`}>{v}</span>
          </li>
        ))}
      </ul>
      <div className="text-[15px] font-bold text-navy">Programme handover</div>
      <div className="mt-auto grid grid-cols-2 gap-2 text-xs text-ink-2">
        <div className="rounded-lg border border-dashed border-[#cfd4dd] p-2.5"><b className="block text-ink">Handing over</b>Signed 14 Oct</div>
        <div className="rounded-lg border border-dashed border-[#cfd4dd] p-2.5"><b className="block text-ink">Receiving</b>Awaiting signature</div>
      </div>
    </div>
  );
}

export function PhaseExplorer() {
  const [value, setValue] = useState(phases[0].id);
  const current = phases.find((p) => p.id === value)!;

  return (
    <section id="tools" aria-labelledby="tools-h" className="relative z-10 bg-navy pt-24 text-white sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-gold/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto w-[min(1160px,100%-32px)]">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold">The tools</p>
          <h2 id="tools-h" className="mt-3 max-w-[24ch] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em]">The Whole CoMM-R Catalogue, Phase by Phase.</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-haze">About 32 tools across the four phases of a mobilization programme. Field tools run on the phone. Planning, review and reports run on the web.</p>
        </Reveal>
        <Tabs.Root value={value} onValueChange={setValue} className="mt-14">
          <Tabs.List aria-label="Programme phases" className="grid grid-cols-2 border-t border-white/15 md:grid-cols-4">
            {phases.map((p) => (
              <Tabs.Trigger key={p.id} value={p.id} className="group relative py-5 pr-4 text-left">
                {p.id === value && <motion.span layoutId="phase-bar" className="absolute -top-px left-0 right-4 h-[3px] rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span className="block text-sm text-haze">{p.n}</span>
                <span className="mt-0.5 block text-xl font-bold text-white/60 transition-colors group-hover:text-white group-data-[state=active]:text-white">{p.name}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <div className="grid items-start gap-12 pt-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="min-w-0">
              {phases.map((p) => (
                <Tabs.Content key={p.id} value={p.id} className="outline-none">
                  <motion.div key={p.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
                    <h3 className="text-2xl font-extrabold tracking-[-0.015em]">{p.title}</h3>
                    <p className="mt-2.5 max-w-[52ch] text-haze">{p.text}</p>
                    <ul className="mt-6 grid max-w-[620px] gap-x-8 sm:grid-cols-2">
                      {p.tools.map(([name, where]) => (
                        <li key={name} className="flex justify-between gap-3 border-b border-white/10 py-3">
                          {name}
                          <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${where === "Mobile" ? "bg-gold/15 text-gold" : "bg-white/10 text-haze"}`}>{where}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </Tabs.Content>
              ))}
            </div>
            <div className="mx-auto -mb-24" aria-hidden="true">
              <AnimatePresence mode="wait">
                <motion.div key={current.id} initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                  {current.screen ? <PhoneFrame screen={current.screen} title="App screen" scale={0.74} lazy={false} /> : <WebMock />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}
