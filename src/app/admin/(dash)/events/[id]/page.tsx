import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ExternalLink } from "lucide-react";
import { db, schema } from "@/db";
import { getSettings } from "@/lib/data";
import { dateToZonedLocal } from "@/lib/utils";
import PageHeader from "@/components/admin/PageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteEvent, updateEvent } from "../../../actions";
import EventForm from "../EventForm";

export const metadata = { title: "Edit event" };

export default async function EditEventPage({ params }: PageProps<"/admin/events/[id]">) {
  const { id } = await params;
  const [event] = await db.select().from(schema.events).where(eq(schema.events.id, Number(id)));
  if (!event) notFound();
  const { timezone } = await getSettings("site");
  return (
    <>
      <PageHeader
        title={event.title}
        back={{ href: "/admin/events", label: "Events" }}
        actions={
          <>
            <Link href={`/events/${event.slug}`} target="_blank" className="abtn-secondary"><ExternalLink className="h-4 w-4" /> View</Link>
            <DeleteButton action={deleteEvent} id={event.id} confirmText={`Delete "${event.title}"?`} />
          </>
        }
      />
      <div className="card">
        <EventForm
          action={updateEvent.bind(null, event.id)}
          timeZone={timezone}
          values={{
            ...event,
            startsAt: dateToZonedLocal(event.startsAt, timezone),
            endsAt: dateToZonedLocal(event.endsAt, timezone),
          }}
        />
      </div>
    </>
  );
}
