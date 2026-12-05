"use client";

import FormShell, { type ActionResult } from "@/components/admin/FormShell";
import Field from "@/components/admin/Field";
import ImageField from "@/components/admin/ImageField";

export type AlbumFormValues = {
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  eventId: number | null;
  date: string;
  published: boolean;
  sortOrder: number;
};

export default function AlbumForm({
  action,
  values,
  events,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  values?: AlbumFormValues;
  events: { id: number; title: string }[];
}) {
  return (
    <FormShell action={action} submitLabel={values ? "Save album" : "Create album"}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="title" label="Album title" defaultValue={values?.title} required className="md:col-span-2" />
        <Field name="date" label="Date" type="date" defaultValue={values?.date} />
        <div>
          <label className="label" htmlFor="f-eventId">Linked event (optional)</label>
          <select id="f-eventId" name="eventId" defaultValue={values?.eventId ?? ""} className="input">
            <option value="">— None —</option>
            {events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}
          </select>
        </div>
        <Field name="description" label="Description" textarea rows={3} defaultValue={values?.description} className="md:col-span-2" />
        <div className="md:col-span-2">
          <ImageField name="coverImage" label="Cover image (optional)" defaultValue={values?.coverImage} folder="gallery" help="If empty, the first photo in the album is used." />
        </div>
        <Field name="sortOrder" label="Display order" type="number" defaultValue={values?.sortOrder ?? 0} help="Lower numbers appear first; otherwise newest first." />
        {values && <Field name="slug" label="URL slug" defaultValue={values.slug} />}
        <label className="flex items-center gap-2 text-sm text-slate-700 md:col-span-2">
          <input type="checkbox" name="published" defaultChecked={values?.published ?? true} className="h-4 w-4 accent-brand-700" />
          Published (visible on the website)
        </label>
      </div>
    </FormShell>
  );
}
