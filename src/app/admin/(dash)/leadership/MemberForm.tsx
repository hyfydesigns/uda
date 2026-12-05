"use client";

import FormShell, { type ActionResult } from "@/components/admin/FormShell";
import Field from "@/components/admin/Field";
import ImageField from "@/components/admin/ImageField";
import type { Member } from "@/db/schema";

export default function MemberForm({
  action,
  member,
}: {
  action: (prev: ActionResult, fd: FormData) => Promise<ActionResult>;
  member?: Member;
}) {
  return (
    <FormShell action={action} submitLabel={member ? "Save changes" : "Add person"}>
      <div className="grid gap-5 md:grid-cols-2">
        <Field name="name" label="Full name" defaultValue={member?.name} required />
        <Field name="title" label="Position / title" defaultValue={member?.title} placeholder="e.g. President" />
        <div>
          <label className="label" htmlFor="f-group">Group</label>
          <select id="f-group" name="group" className="input" defaultValue={member?.group ?? "executive"}>
            <option value="executive">Executives</option>
            <option value="trustee">Board of Trustees</option>
          </select>
        </div>
        <Field name="email" label="Email" type="email" defaultValue={member?.email} />
        <div className="md:col-span-2">
          <ImageField name="photo" label="Photo" defaultValue={member?.photo} folder="leaders" help="Portrait photos (4:5) look best." />
        </div>
        <Field name="bio" label="Short bio (optional)" textarea rows={3} defaultValue={member?.bio} className="md:col-span-2" />
        <Field name="sortOrder" label="Display order" type="number" defaultValue={member?.sortOrder ?? 0} help="Lower numbers appear first." />
        <label className="flex items-center gap-2 self-end pb-2 text-sm text-slate-700">
          <input type="checkbox" name="visible" defaultChecked={member?.visible ?? true} className="h-4 w-4 accent-brand-700" />
          Show on website
        </label>
      </div>
    </FormShell>
  );
}
