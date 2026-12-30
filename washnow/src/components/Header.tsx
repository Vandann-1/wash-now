"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/business";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = nav.map((n) => (
    <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
      aria-current={path === n.href ? "page" : undefined}
      className="block py-3 font-medium text-moss hover:text-forest aria-[current=page]:text-forest aria-[current=page]:underline aria-[current=page]:decoration-lime aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8 lg:py-1">
      {n.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-sage bg-cream/95 backdrop-blur-sm">
      <div className="wrap flex h-18 items-center justify-between gap-3">
        <Link href="/" aria-label="Wash Now home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-base lg:flex">{links}</nav>
        <div className="flex items-center gap-2">
          <Link href="/book" className="btn btn-primary max-sm:hidden">Book a Wash</Link>
          <button type="button" className="grid size-12 place-items-center rounded-full bg-white lg:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="wrap max-h-[calc(100dvh-4.5rem)] overflow-y-auto pb-5 lg:hidden">
          {links}
          <Link href="/book" onClick={() => setOpen(false)} className="btn btn-primary mt-3 w-full">Book a Wash</Link>
        </nav>
      )}
    </header>
  );
}
