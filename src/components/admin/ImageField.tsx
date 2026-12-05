"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadImages } from "./upload";

export default function ImageField({
  name,
  label,
  defaultValue = "",
  folder = "uploads",
  help,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  folder?: string;
  help?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function onFile(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    try {
      const [url] = await uploadImages([files[0]], folder);
      setValue(url);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="relative flex h-28 w-40 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-8 w-8 text-slate-300" />
          )}
          {value && (
            <button
              type="button"
              onClick={() => setValue("")}
              className="absolute top-1 right-1 rounded-full bg-white/90 p-1 text-slate-600 shadow hover:text-red-600"
              aria-label="Remove image"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input type="hidden" name={name} value={value} />
          <button type="button" className="abtn-secondary" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
            {busy ? "Uploading…" : "Upload image"}
          </button>
          <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files)} />
          <input
            className="input"
            placeholder="…or paste an image URL"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label={`${label} URL`}
          />
          {help && <p className="text-xs text-slate-500">{help}</p>}
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
