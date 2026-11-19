"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { GithubIcon, LogoMark } from "@/components/ui/logo";
import { buttonClass } from "@/components/ui/button";
import { nav, site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={cn("sticky top-0 z-40 border-b transition-colors duration-300", scrolled ? "border-line bg-white/85 backdrop-blur-md" : "border-transparent bg-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-[min(1160px,100%-32px)] items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap text-lg font-bold text-navy">
          <LogoMark />
          {site.name}
        </Link>
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn("rounded-lg px-3 py-2 text-[15px] font-medium transition-colors", isActive(item.href) ? "bg-navy/5 text-navy" : "text-ink-2 hover:text-navy")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto hidden sm:block lg:ml-0">
          <a href={site.repo} target="_blank" rel="noopener" className={buttonClass("ghost", "sm")}>
            <GithubIcon className="size-4" aria-hidden="true" />
            GitHub
          </a>
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="ml-auto grid size-10 place-items-center rounded-lg text-navy hover:bg-navy/5 sm:ml-0 lg:hidden" aria-label="Open menu">
            <Menu className="size-6" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-navy-950/40 backdrop-blur-sm" />
            <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(340px,88vw)] flex-col gap-2 bg-white p-6 shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <Dialog.Title className="flex items-center gap-2 font-bold text-navy">
                  <LogoMark size={26} /> {site.name}
                </Dialog.Title>
                <Dialog.Close className="grid size-10 place-items-center rounded-lg hover:bg-navy/5" aria-label="Close menu">
                  <X className="size-6" />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn("rounded-xl px-4 py-3 text-lg font-semibold", isActive(item.href) ? "bg-navy text-white" : "text-navy hover:bg-canvas")}
                >
                  {item.label}
                </Link>
              ))}
              <a href={site.repo} target="_blank" rel="noopener" className={buttonClass("ghost", "md", "mt-auto")}>
                <GithubIcon className="size-5" aria-hidden="true" /> View on GitHub
              </a>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
