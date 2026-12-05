import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ExternalLink, Images, MapPin } from "lucide-react";
import { getAlbumsForEvent, getEventBySlug, getSettings } from "@/lib/data";
import { cn, eventStatus, formatEventWhen, paragraphs } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  return event ? { title: event.title, description: event.summary } : { title: "Event not found" };
}

const STATUS = {
  current: { label: "Happening now", cls: "bg-emerald-100 text-emerald-800" },
  upcoming: { label: "Upcoming event", cls: "bg-gold-100 text-brand-900" },
  past: { label: "Past event", cls: "bg-white/20 text-white" },
};

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  const site = await getSettings("site");
  const albums = await getAlbumsForEvent(event.id);
  const status = eventStatus(event, new Date(), site.timezone);

  return (
    <article>
      <header className="relative isolate overflow-hidden bg-brand-900 text-white">
        {event.image && <Image src={event.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-30" />}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/90 to-brand-800/60" />
        <div className="container-site py-16 sm:py-20">
          <Link href="/events" className="inline-flex items-center gap-1 text-sm text-brand-200 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All events
          </Link>
          <span className={cn("mt-6 inline-block rounded-full px-3 py-1 text-xs font-semibold", STATUS[status].cls)}>
            {STATUS[status].label}
          </span>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold sm:text-5xl">{event.title}</h1>
          <div className="mt-6 flex flex-col gap-2 text-brand-100 sm:flex-row sm:gap-8">
            <p className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-gold-300" /> {formatEventWhen(event, site.timezone)}</p>
            {event.location && <p className="flex items-center gap-2"><MapPin className="h-5 w-5 text-gold-300" /> {event.location}</p>}
          </div>
        </div>
      </header>

      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {event.image && (
            <Image src={event.image} alt="" width={1600} height={900} sizes="(min-width: 1024px) 60vw, 100vw" className="mb-8 h-auto w-full rounded-2xl shadow" />
          )}
          {event.summary && <p className="text-xl font-medium text-brand-900">{event.summary}</p>}
          <div className="prose-site mt-6 text-lg whitespace-pre-line text-slate-700">
            {paragraphs(event.description).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-brand-100 bg-sand p-6">
            <h2 className="font-display text-lg font-bold text-brand-900">Event details</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="font-semibold text-slate-500">When</dt><dd className="text-slate-800">{formatEventWhen(event, site.timezone)}</dd></div>
              {event.location && <div><dt className="font-semibold text-slate-500">Where</dt><dd className="text-slate-800">{event.location}</dd></div>}
            </dl>
            {event.registrationUrl && status !== "past" && (
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full">
                Register / RSVP <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {event.location && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
              >
                Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          {albums.length > 0 && (
            <div className="rounded-2xl border border-brand-100 p-6">
              <h2 className="font-display text-lg font-bold text-brand-900">Photos from this event</h2>
              <ul className="mt-3 space-y-2">
                {albums.map((a) => (
                  <li key={a.id}>
                    <Link href={`/gallery/${a.slug}`} className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">
                      <Images className="h-4 w-4" /> {a.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-2xl bg-brand-900 p-6 text-white">
            <h2 className="font-display text-lg font-bold">Support our events</h2>
            <p className="mt-2 text-sm text-brand-100">Your donation helps us host programs that bring our community together.</p>
            <Link href="/donate" className="btn-gold mt-4">Donate</Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
