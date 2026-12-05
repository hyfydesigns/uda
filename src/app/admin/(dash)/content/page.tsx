import Link from "next/link";
import { getAllSettings } from "@/lib/data";
import PageHeader from "@/components/admin/PageHeader";
import { cn } from "@/lib/utils";
import { SECTIONS } from "./fields";
import SettingsForm from "./SettingsForm";

export const metadata = { title: "Site Content" };

export default async function ContentPage({ searchParams }: PageProps<"/admin/content">) {
  const { tab } = await searchParams;
  const section = SECTIONS.find((s) => s.key === tab) ?? SECTIONS[0];
  const all = await getAllSettings();
  const values = all[section.key] as unknown as Record<string, string>;

  return (
    <>
      <PageHeader title="Site Content" description="Edit the text and images used across the website." />
      <div className="mb-6 flex gap-1 overflow-x-auto border-b border-slate-200">
        {SECTIONS.map((s) => (
          <Link
            key={s.key}
            href={`/admin/content?tab=${s.key}`}
            className={cn(
              "border-b-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap",
              s.key === section.key ? "border-brand-700 text-brand-800" : "border-transparent text-slate-500 hover:text-slate-800",
            )}
          >
            {s.label}
          </Link>
        ))}
      </div>
      <div className="card">
        <p className="mb-6 text-sm text-slate-500">{section.description}</p>
        <SettingsForm key={section.key} sectionKey={section.key} fields={section.fields} values={values} />
      </div>
    </>
  );
}
