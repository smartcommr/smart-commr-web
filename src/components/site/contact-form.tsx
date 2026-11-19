"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { site } from "@/config/site";

const field = "min-h-12 w-full rounded-xl border-[1.5px] border-[#cfd4dd] bg-white px-3.5 py-3 text-base text-ink outline-none transition focus:border-teal focus:ring-4 focus:ring-[#dcf0f6]";

// No backend: builds a mailto link so the visitor's own mail app sends it.
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const org = String(d.get("org") || "");
    const subject = `[${d.get("topic")}] from ${d.get("name")}${org ? `, ${org}` : ""}`;
    const body = `${d.get("message")}\n\n${d.get("name")}\n${org}`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    e.currentTarget.dataset.mailto = href;
    window.location.href = href;
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Name
          <input name="name" autoComplete="name" required className={field} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Organization
          <input name="org" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">
        What&apos;s it about?
        <select name="topic" className={field}>
          <option>Help with the app</option>
          <option>Help with a deployment</option>
          <option>Partnership or pilot</option>
          <option>Contributing</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Message
        <textarea name="message" required rows={5} className={`${field} min-h-32 resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className={buttonClass("primary")}>
          <Send className="size-4" aria-hidden="true" /> Send message
        </button>
        <p className="text-sm text-ink-2" aria-live="polite">
          {sent ? `Your email app should open now. If it doesn't, write to ${site.email}.` : "Opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
