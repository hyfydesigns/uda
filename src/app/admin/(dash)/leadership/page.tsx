import Link from "next/link";
import { asc } from "drizzle-orm";
import { EyeOff, Plus, User } from "lucide-react";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";

export const metadata = { title: "Leadership" };

export default async function LeadershipPage() {
  const all = await db.select().from(schema.members).orderBy(asc(schema.members.sortOrder), asc(schema.members.id));
  const groups = [
    { key: "executive", label: "Executives" },
    { key: "trustee", label: "Board of Trustees" },
  ];
  return (
    <>
      <PageHeader
        title="Leadership"
        description="Executives and Board of Trustees shown on the home and About pages."
        actions={<Link href="/admin/leadership/new" className="abtn-primary"><Plus className="h-4 w-4" /> Add person</Link>}
      />
      {groups.map((g) => (
        <section key={g.key} className="mb-8">
          <h2 className="mb-3 font-semibold text-slate-800">{g.label}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {all.filter((m) => m.group === g.key).map((m) => (
              <li key={m.id}>
                <Link href={`/admin/leadership/${m.id}`} className="card flex items-center gap-4 p-4 transition hover:border-brand-300 sm:p-4">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt="" className="h-14 w-14 rounded-full object-cover object-top" />
                  ) : (
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100"><User className="h-6 w-6 text-slate-400" /></span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">{m.name}</p>
                    <p className="truncate text-sm text-slate-500">{m.title}</p>
                    {!m.visible && <p className="mt-1 inline-flex items-center gap-1 text-xs text-amber-700"><EyeOff className="h-3 w-3" /> Hidden</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
