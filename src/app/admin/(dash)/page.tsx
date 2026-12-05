import Link from "next/link";
import { count, desc, eq } from "drizzle-orm";
import { CalendarDays, Images, Mail, Plus, Users } from "lucide-react";
import { db, schema } from "@/db";
import { getEventsByStatus, getSettings } from "@/lib/data";
import { formatEventWhen } from "@/lib/utils";
import PageHeader from "@/components/admin/PageHeader";

export default async function Dashboard() {
  const site = await getSettings("site");
  const [{ current, upcoming, past }, [photos], [members], [unread], recent] = await Promise.all([
    getEventsByStatus(site.timezone),
    db.select({ n: count() }).from(schema.photos),
    db.select({ n: count() }).from(schema.members),
    db.select({ n: count() }).from(schema.messages).where(eq(schema.messages.read, false)),
    db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)).limit(5),
  ]);

  const stats = [
    { label: "Upcoming events", value: current.length + upcoming.length, href: "/admin/events", icon: CalendarDays },
    { label: "Photos", value: photos.n, href: "/admin/gallery", icon: Images },
    { label: "Leaders", value: members.n, href: "/admin/leadership", icon: Users },
    { label: "Unread messages", value: unread.n, href: "/admin/messages", icon: Mail },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Manage everything on uruanusa.org from here."
        actions={
          <>
            <Link href="/admin/events/new" className="abtn-primary"><Plus className="h-4 w-4" /> New event</Link>
            <Link href="/admin/gallery/new" className="abtn-secondary"><Plus className="h-4 w-4" /> New album</Link>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link key={label} href={href} className="card flex items-center gap-4 transition hover:border-brand-300">
            <span className="rounded-lg bg-brand-50 p-3 text-brand-700"><Icon className="h-5 w-5" /></span>
            <div>
              <p className="text-2xl font-bold text-slate-900">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card">
          <h2 className="font-semibold text-slate-900">Next events</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {[...current, ...upcoming].slice(0, 5).map((e) => (
              <li key={e.id} className="py-3">
                <Link href={`/admin/events/${e.id}`} className="font-medium text-brand-700 hover:underline">{e.title}</Link>
                <p className="text-sm text-slate-500">{formatEventWhen(e, site.timezone)}</p>
              </li>
            ))}
            {current.length + upcoming.length === 0 && (
              <li className="py-3 text-sm text-slate-500">
                No upcoming events. <Link href="/admin/events/new" className="text-brand-700 underline">Create one</Link> to show it on the home page.
              </li>
            )}
          </ul>
          <p className="mt-2 text-xs text-slate-400">{past.length} past event(s) in the archive.</p>
        </section>
        <section className="card">
          <h2 className="font-semibold text-slate-900">Recent messages</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {recent.map((m) => (
              <li key={m.id} className="py-3">
                <p className="flex items-center gap-2 font-medium text-slate-800">
                  {!m.read && <span className="h-2 w-2 rounded-full bg-gold-500" aria-label="Unread" />}
                  {m.name} <span className="font-normal text-slate-400">· {m.email}</span>
                </p>
                <p className="line-clamp-1 text-sm text-slate-500">{m.message}</p>
              </li>
            ))}
            {recent.length === 0 && <li className="py-3 text-sm text-slate-500">No messages yet.</li>}
          </ul>
          <Link href="/admin/messages" className="mt-2 inline-block text-sm text-brand-700 hover:underline">All messages →</Link>
        </section>
      </div>
    </>
  );
}
