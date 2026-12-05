import PageHeader from "@/components/admin/PageHeader";
import { getSettings } from "@/lib/data";
import { createEvent } from "../../../actions";
import EventForm from "../EventForm";

export const metadata = { title: "New event" };

export default async function NewEventPage() {
  const site = await getSettings("site");
  return (
    <>
      <PageHeader title="New event" back={{ href: "/admin/events", label: "Events" }} />
      <div className="card"><EventForm action={createEvent} timeZone={site.timezone} /></div>
    </>
  );
}
