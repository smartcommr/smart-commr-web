import Link from "next/link";
import { ArrowRight, Code2, Server, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const cards = [
  { href: "/download", icon: Smartphone, title: "Get the app", text: "Install on Android, point it at your server, and work offline." },
  { href: "/get-started", icon: Server, title: "Deploy your server", text: "Try it on a laptop in minutes, or set up production in an afternoon." },
  { href: "/contribute", icon: Code2, title: "Help build it", text: "Report bugs, fix forms, translate, or send code." },
];

export function CtaBand() {
  return (
    <section aria-label="Next steps" className="bg-white py-24 sm:py-28">
      <Container>
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.08}>
              <Link href={c.href} className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy p-7 text-white transition-transform hover:-translate-y-1">
                <span aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-gold/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
                <c.icon className="relative size-8 text-gold" aria-hidden="true" />
                <h2 className="relative mt-6 text-2xl font-extrabold">{c.title}</h2>
                <p className="relative mt-2 text-haze">{c.text}</p>
                <span className="relative mt-6 inline-flex items-center gap-2 font-semibold text-gold">
                  Go <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
