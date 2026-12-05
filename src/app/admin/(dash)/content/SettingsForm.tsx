"use client";

import FormShell from "@/components/admin/FormShell";
import ImageField from "@/components/admin/ImageField";
import Field from "@/components/admin/Field";
import { saveSettings } from "../../actions";
import type { SettingsKey } from "@/lib/content-defaults";
import type { FieldDef } from "./fields";
import { cn } from "@/lib/utils";

export default function SettingsForm({
  sectionKey,
  fields,
  values,
}: {
  sectionKey: SettingsKey;
  fields: FieldDef[];
  values: Record<string, string>;
}) {
  return (
    <FormShell action={saveSettings.bind(null, sectionKey)}>
      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((f) => {
          const cls = cn(f.full && "md:col-span-2");
          if (f.type === "image") {
            return (
              <div key={f.name} className={cls}>
                <ImageField name={f.name} label={f.label} defaultValue={values[f.name]} folder="site" help={f.help} />
              </div>
            );
          }
          if (f.type === "select") {
            return (
              <div key={f.name} className={cls}>
                <label className="label" htmlFor={`f-${f.name}`}>{f.label}</label>
                <select id={`f-${f.name}`} name={f.name} defaultValue={values[f.name]} className="input">
                  {f.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {f.help && <p className="mt-1 text-xs text-slate-500">{f.help}</p>}
              </div>
            );
          }
          return (
            <Field
              key={f.name}
              name={f.name}
              label={f.label}
              defaultValue={values[f.name]}
              type={f.type === "textarea" ? undefined : f.type}
              textarea={f.type === "textarea"}
              rows={f.rows}
              help={f.help}
              className={cls}
            />
          );
        })}
      </div>
    </FormShell>
  );
}
