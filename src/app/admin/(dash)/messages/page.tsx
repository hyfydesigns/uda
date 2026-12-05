import { desc } from "drizzle-orm";
import { Mail, MailOpen, Phone } from "lucide-react";
import { db, schema } from "@/db";
import { getSettings } from "@/lib/data";
import PageHeader from "@/components/admin/PageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteMessage, toggleMessageRead } from "../../actions";
import { cn } from "@/lib/utils";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const [site, all] = await Promise.all([
    getSettings("site"),
    db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)),
  ]);
  return (
    <>
      <PageHeader title="Messages" description="Submissions from the website contact form." />
      <ul className="space-y-3">
        {all.map((m) => (
          <li key={m.id} className={cn("card", !m.read && "border-l-4 border-l-gold-400")}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-slate-900">{m.name}{m.subject && <span className="font-normal text-slate-500"> — {m.subject}</span>}</p>
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1 text-brand-700 hover:underline"><Mail className="h-3.5 w-3.5" />{m.email}</a>
                  {m.phone && <a href={`tel:${m.phone}`} className="inline-flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{m.phone}</a>}
                  <span>{new Intl.DateTimeFormat("en-US", { timeZone: site.timezone, dateStyle: "medium", timeStyle: "short" }).format(m.createdAt)}</span>
                </p>
              </div>
              <div className="flex gap-2">
                <form action={toggleMessageRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="read" value={m.read ? "false" : "true"} />
                  <button type="submit" className="abtn-secondary">
                    {m.read ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
                    {m.read ? "Mark unread" : "Mark read"}
                  </button>
                </form>
                <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + (m.subject || "Your message"))}`} className="abtn-primary">Reply</a>
                <DeleteButton action={deleteMessage} id={m.id} compact confirmText="Delete this message?" />
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-slate-700">{m.message}</p>
          </li>
        ))}
        {all.length === 0 && <li className="card text-sm text-slate-500">No messages yet.</li>}
      </ul>
    </>
  );
}
