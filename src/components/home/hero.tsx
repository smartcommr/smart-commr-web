"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/config/site";

const facts = ["Apache-2.0", "Works offline", "One server, your data", "Connects to DHIS2"];

const sheetRows = [
  ["Community", "Sabon Gari"],
  ["Ward / LGA", "Gidan Igwe, Sokoto N."],
  ["Latitude", "13.006?"],
  ["Population", "approx 4,000"],
  ["Mapped by", "Y. Adamu"],
];

const floatChips = [
  { cls: "chip-pending", label: "Saved on the phone", pos: "left-[34%] top-0", delay: 1.1 },
  { cls: "chip-synced", label: "Synced", pos: "-right-3 top-[44%]", delay: 1.4 },
  { cls: "chip-approved", label: "Approved", pos: "left-[6%] -bottom-4", delay: 1.7 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (reduce) video.current?.pause();
  }, [reduce]);
  const ease = [0.22, 1, 0.36, 1] as const;
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } });

  return (
    <section className="dot-grid relative -mt-16 overflow-hidden bg-gradient-to-b from-white via-canvas to-canvas pt-16" aria-labelledby="hero-h">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 h-[640px] w-[640px] rounded-full bg-gold/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 bottom-0 h-[520px] w-[520px] rounded-full bg-teal/15 blur-3xl" />

      <div className="relative mx-auto grid w-[min(1160px,100%-32px)] items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.02fr_1fr]">
        <div>
          <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white/70 px-3 py-1 text-sm font-semibold text-teal backdrop-blur">
            <span className="size-2 animate-pulse rounded-full bg-teal" /> Open source · Built by the community, for the community
          </motion.p>
          <motion.h1 {...rise(0.08)} id="hero-h" className="mt-6 text-[clamp(40px,5.4vw,68px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-navy">
            Community Mobilization,{" "}
            <span className="relative whitespace-nowrap text-ink-2">
              On Paper
              <motion.span
                aria-hidden="true"
                className="absolute -inset-x-1 top-[54%] h-[0.12em] origin-left -rotate-2 rounded bg-pencil"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: [0.6, 0.1, 0.3, 1] }}
              />
            </span>{" "}
            <span className="bg-gradient-to-r from-teal to-blue bg-clip-text text-transparent">On the Phone.</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-6 max-w-[56ch] text-lg text-ink-2 sm:text-xl">
            SMART CoMM-R puts the CoMM-R tools on a phone that works with no signal, and on a web app where supervisors review and managers report. It&apos;s open source, and it runs on your own server.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
            <Link href="/get-started" className={buttonClass("primary")}>
              Set up your server <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/download" className={buttonClass("ghost")}>
              Get the app
            </Link>
            <a href="#demo" className="inline-flex min-h-12 items-center gap-2 px-2 font-semibold text-blue hover:text-navy">
              <span className="grid size-8 place-items-center rounded-full bg-gold text-navy-950">
                <Play className="size-3.5 fill-current" aria-hidden="true" />
              </span>
              Watch the 50-second story
            </a>
          </motion.div>
          <motion.ul {...rise(0.32)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-2">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-teal" aria-hidden="true" />
                {f}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative mx-auto w-full max-w-[600px]" aria-hidden="true">
          {/* The paper form it replaces, peeking out behind the screen. */}
          <motion.div
            className="paper-sheet absolute -left-2 top-6 hidden w-[300px] rounded-[3px] border border-[#d5dce5] px-6 pb-7 pt-6 shadow-[0_2px_0_#e4e8ee,0_18px_40px_-18px_rgb(33_41_92/0.35)] sm:block"
            initial={{ opacity: 0, rotate: -12, x: -40 }}
            animate={{ opacity: 1, rotate: -7, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            <div className="relative pl-7 text-[11px] font-bold text-ink-2">
              CoMM-R tool MOB-04 · Community Mapping
              <strong className="mt-1 block text-base text-ink">Section 4: Location</strong>
            </div>
            <dl className="relative mt-5 pl-7">
              {sheetRows.map(([k, v]) => (
                <div key={k} className="flex h-[34px] items-baseline gap-2.5">
                  <dt className="whitespace-nowrap text-[11px] font-medium text-ink-2">{k}</dt>
                  <dd className="whitespace-nowrap font-hand text-[22px] font-bold leading-none text-pencil">{v}</dd>
                </div>
              ))}
            </dl>
            <span className="absolute bottom-3 right-4 -rotate-3 font-hand text-lg font-bold text-[#b4483b]">re-type at office!</span>
          </motion.div>

          <motion.div
            className="relative ml-auto mt-24 w-full overflow-hidden rounded-[28px] border-[10px] border-[#1a1d2b] bg-[#1a1d2b] shadow-[0_40px_80px_-30px_rgb(33_41_92/0.6)] sm:mt-32 sm:w-[86%]"
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
          >
            <video ref={video} className="block aspect-[53/30] w-full rounded-[18px] object-cover" autoPlay muted loop playsInline preload="auto" poster="/media/hero-poster.jpg">
              <source src="/media/hero-loop.webm" type="video/webm" />
              <source src="/media/hero-loop.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {floatChips.map((c) => (
            <motion.span
              key={c.label}
              className={`chip ${c.cls} absolute z-10 ${c.pos} px-3 py-1.5 text-[13px] shadow-lg`}
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
              transition={{ opacity: { delay: c.delay }, scale: { delay: c.delay }, y: { delay: c.delay, duration: 4, repeat: Infinity, ease: "easeInOut" } }}
            >
              {c.label}
            </motion.span>
          ))}
        </div>
      </div>
      <span className="sr-only">{site.name}</span>
    </section>
  );
}
