import Link from "next/link";
import { buttonClass } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="dot-grid grid min-h-[70vh] place-items-center px-4 py-24 text-center">
      <div>
        <p className="font-hand text-6xl font-bold text-pencil">404</p>
        <h1 className="mt-2 text-4xl font-extrabold text-navy">This page went missing on the way to the office.</h1>
        <p className="mt-3 text-ink-2">It may have moved, or the link may be wrong.</p>
        <Link href="/" className={buttonClass("primary", "md", "mt-8")}>Back to the home page</Link>
      </div>
    </section>
  );
}
