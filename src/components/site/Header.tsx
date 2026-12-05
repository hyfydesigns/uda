"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header({ name, shortName, logo }: { name: string; shortName: string; logo: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 backdrop-blur">
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          {logo && <Image src={logo} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full" priority />}
          <span className="min-w-0">
            <span className="hidden font-display text-lg leading-tight font-bold text-brand-800 sm:block">{name}</span>
            <span className="font-display text-lg font-bold text-brand-800 sm:hidden">{shortName}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                isActive(item.href) ? "bg-brand-50 text-brand-800" : "text-slate-700 hover:text-brand-700",
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/donate" className="btn-gold ml-2">
            <Heart className="h-4 w-4" aria-hidden /> Donate
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/donate" className="btn-gold px-4 py-2">
            <Heart className="h-4 w-4" aria-hidden /> Donate
          </Link>
          <button
            type="button"
            className="rounded-full p-2 text-brand-800 hover:bg-brand-50"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-brand-100 bg-white lg:hidden" aria-label="Mobile">
          <div className="container-site flex flex-col py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-3 font-semibold",
                  isActive(item.href) ? "bg-brand-50 text-brand-800" : "text-slate-700",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
      <div className="ring-band h-1" />
    </header>
  );
}
