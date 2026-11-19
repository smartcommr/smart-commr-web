"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "motion/react";
import { useState } from "react";
import { Laptop, Server, Smartphone } from "lucide-react";
import type { ReactNode } from "react";

export type SetupTab = { id: string; label: string; icon: "laptop" | "server" | "phone"; body: ReactNode };

const icons = { laptop: Laptop, server: Server, phone: Smartphone };

export function SetupTabs({ tabs }: { tabs: SetupTab[] }) {
  const [value, setValue] = useState(tabs[0].id);
  return (
    <Tabs.Root value={value} onValueChange={setValue}>
      <Tabs.List aria-label="Setup options" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1.5">
        {tabs.map((t) => {
          const Icon = icons[t.icon];
          return (
            <Tabs.Trigger key={t.id} value={t.id} className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-[15px] font-semibold text-ink-2 data-[state=active]:text-white">
              {t.id === value && <motion.span layoutId="setup-pill" className="absolute inset-0 rounded-xl bg-navy" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <Icon className="relative size-4" aria-hidden="true" />
              <span className="relative">{t.label}</span>
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>
      {tabs.map((t) => (
        <Tabs.Content key={t.id} value={t.id} className="mt-10 outline-none">
          {t.body}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
