"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

// Shell snippet. "$ " lines are commands, "# " lines and trailing "  # " are comments.
// Copy takes only the commands, without prompts or comments (same rule as the prototype).
export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const lines = code.trim().split("\n");

  const copy = async () => {
    const text = lines
      .filter((l) => !l.trimStart().startsWith("#"))
      .map((l) => l.replace(/^\$ /, "").replace(/\s{2,}#.*$/, "").trimEnd())
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 1800);
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-navy-950 shadow-[0_30px_60px_-30px_rgb(23_27_61/0.8)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-[#f1b3a9]" />
          <i className="size-2.5 rounded-full bg-gold/80" />
          <i className="size-2.5 rounded-full bg-[#9fd3b4]" />
          {title && <span className="ml-3 text-xs font-medium text-haze">{title}</span>}
        </div>
        <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-[#e6eaf5] hover:bg-white/10">
          {state === "done" ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          {state === "done" ? "Copied" : state === "failed" ? "Select and copy" : "Copy"}
        </button>
      </div>
      <pre tabIndex={0} aria-label={title ? `${title} commands` : "Commands"} className="overflow-x-auto p-5 font-mono text-[13.5px] leading-[1.8] text-[#e6eaf5]">
        {lines.map((l, i) => {
          if (l.trimStart().startsWith("#")) return <div key={i} className="text-[#8b93c2]">{l}</div>;
          const [cmd, comment] = l.split(/(?=\s{2,}#)/);
          const isCmd = cmd.startsWith("$ ");
          return (
            <div key={i}>
              {isCmd && <span className="select-none text-gold">$ </span>}
              {isCmd ? cmd.slice(2) : cmd}
              {comment && <span className="text-[#8b93c2]">{comment}</span>}
            </div>
          );
        })}
      </pre>
    </div>
  );
}
