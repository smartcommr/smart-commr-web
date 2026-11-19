import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "gold" | "light";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-800 shadow-[0_10px_30px_-12px_rgb(33_41_92/0.6)]",
  ghost: "border-[1.5px] border-[#b9c0cf] text-navy hover:border-navy bg-white/40",
  gold: "bg-gold text-navy-950 hover:bg-[#f7b65e] shadow-[0_10px_30px_-12px_rgb(244_167_66/0.7)]",
  light: "border-[1.5px] border-white/30 text-white hover:border-white hover:bg-white/5",
};

// Class string for links styled as buttons, so <Link> and <a> share one look.
export function buttonClass(variant: Variant = "primary", size: "md" | "sm" = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
    size === "md" ? "min-h-12 px-6 text-base" : "min-h-10 px-4 text-sm",
    variants[variant],
    extra,
  );
}
