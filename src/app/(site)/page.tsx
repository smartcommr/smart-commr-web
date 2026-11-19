import { Hero } from "@/components/home/hero";
import { Compare } from "@/components/home/compare";
import { DemoVideo } from "@/components/home/demo-video";
import { PhaseExplorer } from "@/components/home/phase-explorer";
import { Journey } from "@/components/home/journey";
import { Roles } from "@/components/home/roles";
import { OneServer } from "@/components/home/one-server";
import { CtaBand } from "@/components/home/cta-band";
import { Community } from "@/components/home/community";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Compare />
      <DemoVideo />
      <PhaseExplorer />
      <Journey />
      <Roles />
      <OneServer />
      <CtaBand />
      <Community />
    </>
  );
}
