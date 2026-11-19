"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion.Root type="single" collapsible className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((it) => (
        <Accordion.Item key={it.q} value={it.q}>
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-navy hover:bg-canvas/60">
              {it.q}
              <ChevronDown className="size-5 shrink-0 text-ink-2 transition-transform duration-300 group-data-[state=open]:rotate-180" aria-hidden="true" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden px-6 text-ink-2 data-[state=closed]:animate-fd-accordion-up data-[state=open]:animate-fd-accordion-down">
            <p className="pb-5">{it.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
