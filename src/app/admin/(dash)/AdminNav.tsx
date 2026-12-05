"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  CalendarDays,
  ExternalLink,
  FileText,
  HandHeart,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Sparkles,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { logout } from "../actions";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/content", label: "Site Content", icon: FileText },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/gallery", label: "Photo Gallery", icon: Images },
  { href: "/admin/leadership", label: "Leadership", icon: Users },
  { href: "/admin/services", label: "Services", icon: Sparkles },
  { href: "/admin/content?tab=donate", label: "Donations", icon: HandHeart },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/users", label: "Admin Users", icon: UserCog },
];

export default function AdminNav({ user, unread }: { user: string; unread: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  const active = (href: string) => {
    const path = href.split("?")[0];
    if (href.includes("?")) return false;
    return path === "/admin" ? pathname === "/admin" : pathname.startsWith(path);
  };

  return (
    <>
      <div className="flex items-center justify-between border-b border-slate-200 bg-brand-950 px-4 py-3 text-white lg:hidden">
        <span className="font-semibold">UDA Admin</span>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="rounded p-1 hover:bg-white/10">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <aside
        className={cn(
          "w-full shrink-0 bg-brand-950 text-brand-100 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:flex-col",
          open ? "block" : "hidden lg:flex",
        )}
      >
        <div className="hidden items-center gap-3 border-b border-brand-900 px-5 py-5 lg:flex">
          <Image src="/images/site/logo.png" alt="" width={40} height={40} className="rounded-full bg-white" />
          <div className="leading-tight">
            <p className="font-semibold text-white">Uruan USA</p>
            <p className="text-xs text-brand-300">Admin dashboard</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                active(href) ? "bg-brand-800 text-white" : "hover:bg-brand-900 hover:text-white",
              )}
            >
              <Icon className="h-4 w-4" /> <span className="flex-1">{label}</span>
              {label === "Messages" && unread > 0 && (
                <span className="rounded-full bg-gold-400 px-2 text-xs font-bold text-brand-950">{unread}</span>
              )}
            </Link>
          ))}
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-brand-900 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" /> View website
          </a>
        </nav>
        <div className="border-t border-brand-900 p-4">
          <p className="truncate text-xs text-brand-300">Signed in as</p>
          <p className="truncate text-sm font-medium text-white">{user}</p>
          <form action={logout} className="mt-3">
            <button type="submit" className="inline-flex items-center gap-2 text-sm text-brand-200 hover:text-white">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
