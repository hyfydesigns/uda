import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import EventCard from "@/components/site/EventCard";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import { getEventsByStatus, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Events" };

export default async function EventsPage() {
  const site = await getSettings("site");
  const { current, upcoming, past } = await getEventsByStatus(site.timezone);
  const tz = site.timezone;

  return (
    <>
      <PageHero title="Events" subtitle="Gatherings, celebrations and programs that bring our community together." />

      {current.length > 0 && (
        <section className="border-b border-emerald-100 bg-emerald-50/50 py-16">
          <div className="container-site">
            <SectionHeading eyebrow="Happening now" title="Current Events" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {current.map((e) => <EventCard key={e.id} event={e} timeZone={tz} />)}
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container-site">
          <SectionHeading eyebrow="Save the date" title="Upcoming Events" />
          {upcoming.length ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((e) => <EventCard key={e.id} event={e} timeZone={tz} />)}
            </div>
          ) : (
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-dashed border-brand-200 p-8 text-slate-600">
              <CalendarDays className="h-8 w-8 shrink-0 text-brand-300" />
              No upcoming events are scheduled yet. Please check back soon.
            </div>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="bg-sand py-16">
          <div className="container-site">
            <SectionHeading eyebrow="Archive" title="Past Events" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((e) => <EventCard key={e.id} event={e} timeZone={tz} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
