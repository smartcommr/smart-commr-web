"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    void ref.current?.play();
  };

  return (
    <section id="demo" aria-labelledby="demo-h" className="relative scroll-mt-16 overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/25 blur-[120px]" />
      <div className="relative mx-auto w-[min(1160px,100%-32px)]">
        <Reveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-gold">See it in action</p>
          <h2 id="demo-h" className="mx-auto mt-3 max-w-[22ch] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em]">
            From a Sheet Under a Tree to an Approved Report.
          </h2>
          <p className="mx-auto mt-4 max-w-[58ch] text-lg text-haze">Fifty seconds on how one mapping visit in Sokoto travels from Yusuf&apos;s phone to Hauwa&apos;s review and into the monthly report.</p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-[920px]">
          <div className="relative rounded-[22px] bg-gradient-to-br from-white/25 via-white/5 to-gold/30 p-[1.5px] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.6)]">
            <div className="relative overflow-hidden rounded-[21px] bg-navy-950">
              <video
                ref={ref}
                className="block aspect-[53/30] w-full"
                poster="/media/demo-poster.jpg"
                preload="none"
                playsInline
                controls={playing}
                onPause={() => ref.current?.ended && setPlaying(false)}
                onEnded={() => setPlaying(false)}
                aria-label="SMART CoMM-R explainer video"
              >
                <source src="/media/demo.webm" type="video/webm" />
                <source src="/media/demo.mp4" type="video/mp4" />
              </video>
              {!playing && (
                <button type="button" onClick={start} className="group absolute inset-0 grid place-items-center bg-navy-950/20 transition-colors hover:bg-navy-950/10" aria-label="Play the SMART CoMM-R explainer video, 52 seconds, with sound">
                  <span className="relative grid size-20 place-items-center rounded-full bg-gold text-navy-950 shadow-[0_0_0_10px_rgb(244_167_66/0.25)] transition-transform group-hover:scale-110 sm:size-24">
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" aria-hidden="true" />
                    <Play className="relative ml-1 size-8 fill-current" aria-hidden="true" />
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full bg-navy-950/70 px-3 py-1 text-sm font-semibold backdrop-blur">0:52 · Sound on</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
