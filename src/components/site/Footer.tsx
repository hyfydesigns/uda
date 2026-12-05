import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import type { SiteSettings } from "@/lib/content-defaults";

const SOCIALS: { key: keyof SiteSettings; label: string }[] = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "twitter", label: "X / Twitter" },
  { key: "youtube", label: "YouTube" },
  { key: "linkedin", label: "LinkedIn" },
];

export default function Footer({ site }: { site: SiteSettings }) {
  const socials = SOCIALS.filter((s) => site[s.key]);
  return (
    <footer className="mt-auto bg-brand-950 text-brand-100">
      <div className="ring-band h-1" />
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            {site.logo && <Image src={site.logo} alt="" width={56} height={56} className="h-14 w-14 rounded-full bg-white" />}
            <p className="font-display text-xl font-bold text-white">{site.name}</p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-200">{site.footerText}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={String(site[s.key])}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-brand-700 px-3 py-1 text-xs font-semibold hover:bg-brand-800"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About Us"],
              ["/events", "Events"],
              ["/gallery", "Photo Gallery"],
              ["/donate", "Donate"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-gold-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            {site.email && (
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-gold-300">
                  {site.email}
                </a>
              </li>
            )}
            {site.phone && (
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-gold-300">
                  {site.phone}
                </a>
              </li>
            )}
            {site.address && (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span className="whitespace-pre-line">{site.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-900">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-brand-300 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>A non-profit organization</p>
        </div>
      </div>
    </footer>
  );
}
