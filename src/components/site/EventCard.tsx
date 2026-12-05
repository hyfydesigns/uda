import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { Event } from "@/db/schema";
import { cn, dateBadge, eventStatus, formatEventWhen } from "@/lib/utils";

const STATUS = {
  current: { label: "Happening now", cls: "bg-emerald-100 text-emerald-800" },
  upcoming: { label: "Upcoming", cls: "bg-brand-100 text-brand-800" },
  past: { label: "Past event", cls: "bg-slate-100 text-slate-600" },
};

export default function EventCard({ event, timeZone }: { event: Event; timeZone: string }) {
  const status = eventStatus(event, new Date(), timeZone);
  const badge = dateBadge(event.startsAt, timeZone);
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md",
        status === "current" ? "border-emerald-300" : "border-brand-100",
      )}
    >
      <Link href={`/events/${event.slug}`} className="relative block aspect-[16/9] bg-brand-100">
        {event.image ? (
          <Image
            src={event.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={cn("object-cover transition duration-500 group-hover:scale-[1.03]", status === "past" && "grayscale-[40%]")}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-700 to-brand-900">
            <CalendarDays className="h-14 w-14 text-brand-300" />
          </div>
        )}
        <div className="absolute top-3 left-3 rounded-xl bg-white px-3 py-2 text-center shadow">
          <p className="text-xs font-bold text-gold-600 uppercase">{badge.month}</p>
          <p className="font-display text-2xl leading-none font-bold text-brand-900">{badge.day}</p>
        </div>
        <span className={cn("absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold", STATUS[status].cls)}>
          {STATUS[status].label}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold text-brand-900">
          <Link href={`/events/${event.slug}`} className="hover:text-brand-600">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
          {formatEventWhen(event, timeZone)}
        </p>
        {event.location && (
          <p className="mt-1 flex items-start gap-2 text-sm text-slate-600">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
            {event.location}
          </p>
        )}
        {event.summary && <p className="mt-3 line-clamp-3 text-slate-700">{event.summary}</p>}
        <div className="mt-auto pt-4">
          <Link href={`/events/${event.slug}`} className="text-sm font-semibold text-brand-700 hover:underline">
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}
