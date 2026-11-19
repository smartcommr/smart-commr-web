import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

// One of the Figma-export app screens in public/screens, scaled into a phone.
export function PhoneFrame({ screen, title, scale = 0.78, className, lazy = true }: { screen: string; title: string; scale?: number; className?: string; lazy?: boolean }) {
  return (
    <div className={cn("phone", className)} style={{ "--s": scale } as CSSProperties} aria-hidden="true">
      <div className="screen">
        <iframe src={`/screens/${screen}.html`} title={title} tabIndex={-1} loading={lazy ? "lazy" : "eager"} />
      </div>
    </div>
  );
}
