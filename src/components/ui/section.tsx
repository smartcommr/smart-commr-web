import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-[min(1160px,100%-32px)]", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-bold uppercase tracking-[0.14em] text-teal", className)}>{children}</p>;
}

export function H2({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={cn("mt-3 max-w-[24ch] text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy", className)}>
      {children}
    </h2>
  );
}

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("mt-4 max-w-[60ch] text-lg text-ink-2", className)}>{children}</p>;
}

// Header band used at the top of every inner page.
export function PageHero({ eyebrow, title, lede, children }: { eyebrow: string; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <header className="dot-grid relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-canvas">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-gold/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-teal/10 blur-3xl" />
      <Container className="relative py-16 sm:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-[20ch] text-[clamp(36px,5vw,60px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-navy">{title}</h1>
        {lede && <p className="mt-5 max-w-[62ch] text-lg text-ink-2 sm:text-xl">{lede}</p>}
        {children}
      </Container>
    </header>
  );
}
