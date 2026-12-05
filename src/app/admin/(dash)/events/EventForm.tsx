"use client";

import FormShell, { type ActionResult } from "@/components/admin/FormShell";
import Field from "@/components/admin/Field";
import ImageField from "@/components/admin/ImageField";

export type EventFormValues = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  location: string;
  startsAt: string;
  endsAt: string;
  image: string;
  registrationUrl: string;
  published: boolean;
};

export default function EventForm({
  action,
  values,
  timeZone,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  values?: EventFormValues;
  timeZone: string;
}) {
  return (
    <FormShell action={action} submitLabel={values ? "Save event" : "Create event"}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="title" label="Event title" defaultValue={values?.title} required className="md:col-span-2" />
        <Field
          name="startsAt"
          label="Starts"
          type="datetime-local"
          defaultValue={values?.startsAt}
          required
          help={`Time zone: ${timeZone}`}
        />
        <Field
          name="endsAt"
          label="Ends (optional)"
          type="datetime-local"
          defaultValue={values?.endsAt}
          help="Without an end time, the event counts as current for the rest of its start day."
        />
        <Field name="location" label="Location" defaultValue={values?.location} placeholder="Venue, City, State or 'Online'" className="md:col-span-2" />
        <Field name="summary" label="Short summary" textarea rows={2} defaultValue={values?.summary} className="md:col-span-2" help="Shown on event cards." />
        <Field name="description" label="Full description" textarea rows={8} defaultValue={values?.description} className="md:col-span-2" help="Leave a blank line between paragraphs." />
        <div className="md:col-span-2">
          <ImageField name="image" label="Event image / flyer" defaultValue={values?.image} folder="events" />
        </div>
        <Field name="registrationUrl" label="Registration / RSVP link (optional)" type="url" defaultValue={values?.registrationUrl} />
        {values && <Field name="slug" label="URL slug" defaultValue={values.slug} help="The address of the event page: /events/slug" />}
        <label className="flex items-center gap-2 text-sm text-slate-700 md:col-span-2">
          <input type="checkbox" name="published" defaultChecked={values?.published ?? true} className="h-4 w-4 accent-brand-700" />
          Published (visible on the website)
        </label>
      </div>
    </FormShell>
  );
}
