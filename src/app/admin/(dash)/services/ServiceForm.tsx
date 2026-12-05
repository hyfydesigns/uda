"use client";

import FormShell, { type ActionResult } from "@/components/admin/FormShell";
import Field from "@/components/admin/Field";
import ImageField from "@/components/admin/ImageField";
import type { Service } from "@/db/schema";

export default function ServiceForm({
  action,
  service,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  service?: Service;
}) {
  return (
    <FormShell action={action} submitLabel={service ? "Save changes" : "Add service"}>
      <Field name="title" label="Title" defaultValue={service?.title} required />
      <Field name="description" label="Description" textarea rows={4} defaultValue={service?.description} />
      <ImageField name="image" label="Image" defaultValue={service?.image} folder="services" />
      <Field name="sortOrder" label="Display order" type="number" defaultValue={service?.sortOrder ?? 0} className="max-w-xs" />
    </FormShell>
  );
}
