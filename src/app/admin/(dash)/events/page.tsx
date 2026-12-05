import Link from "next/link";
import { desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db, schema } from "@/db";
import { getSettings } from "@/lib/data";
import { cn, eventStatus, formatEventWhen } from "@/lib/utils";
import PageHeader from "@/components/admin/PageHeader";

export const metadata = { title: "Events" };

const BADGE = {
  current: "bg-emerald-100 text-emerald-800",
  upcoming: "bg-brand-100 text-brand-800",
  past: "bg-slate-100 text-slate-600",
};

export default async function EventsAdminPage() {
  const site = await getSettings("site");
  const all = await db.select().from(schema.events).orderBy(desc(schema.events.startsAt));
  const now = new Date();
  return (
    <>
      <PageHeader
        title="Events"
        description="Events are sorted into Upcoming, Current and Past automatically by date. The next upcoming events appear on the home page."
        actions={<Link href="/admin/events/new" className="abtn-primary"><Plus className="h-4 w-4" /> New event</Link>}
      />
      <div className="card overflow-x-auto p-0 sm:p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 uppercase">
            <tr>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">When</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {all.map((e) => {
              const st = eventStatus(e, now, site.timezone);
              return (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <Link href={`/admin/events/${e.id}`} className="font-medium text-brand-700 hover:underline">{e.title}</Link>
                    {e.location && <p className="text-xs text-slate-500">{e.location}</p>}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatEventWhen(e, site.timezone)}</td>
                  <td className="px-4 py-3">
                    <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold capitalize", BADGE[st])}>{st}</span>
                    {!e.published && <span className="ml-2 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">Draft</span>}
                  </td>
                </tr>
              );
            })}
            {all.length === 0 && (
              <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-500">No events yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
