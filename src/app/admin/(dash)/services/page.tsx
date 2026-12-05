import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";

export const metadata = { title: "Services" };

export default async function ServicesPage() {
  const all = await db.select().from(schema.services).orderBy(asc(schema.services.sortOrder), asc(schema.services.id));
  return (
    <>
      <PageHeader
        title="Services & Initiatives"
        description="Programs shown on the home, About and Donate pages."
        actions={<Link href="/admin/services/new" className="abtn-primary"><Plus className="h-4 w-4" /> Add service</Link>}
      />
      <ul className="space-y-3">
        {all.map((s) => (
          <li key={s.id}>
            <Link href={`/admin/services/${s.id}`} className="card flex items-center gap-4 p-4 transition hover:border-brand-300 sm:p-4">
              {s.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.image} alt="" className="h-16 w-20 rounded-lg object-cover" />
              )}
              <div className="min-w-0">
                <p className="font-medium text-slate-900">{s.title}</p>
                <p className="line-clamp-1 text-sm text-slate-500">{s.description}</p>
              </div>
            </Link>
          </li>
        ))}
        {all.length === 0 && <li className="text-sm text-slate-500">No services yet.</li>}
      </ul>
    </>
  );
}
