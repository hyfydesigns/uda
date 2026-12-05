"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Upload } from "lucide-react";
import { uploadImages } from "@/components/admin/upload";
import { addPhotos } from "../../actions";

export default function PhotoUploader({ albumId }: { albumId: number }) {
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [, startTransition] = useTransition();

  async function handle(files: File[]) {
    const images = files.filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    setError("");
    setProgress({ done: 0, total: images.length });
    const urls: string[] = [];
    try {
      // Upload in small batches and save each batch so progress is never lost.
      for (let i = 0; i < images.length; i += 4) {
        const batch = images.slice(i, i + 4);
        const uploaded = await uploadImages(batch, "gallery", () => setProgress((p) => p && { ...p, done: p.done + 1 }));
        urls.push(...uploaded);
        await addPhotos(albumId, uploaded);
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setProgress(null);
      if (input.current) input.current.value = "";
      startTransition(() => router.refresh());
    }
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handle(Array.from(e.dataTransfer.files));
      }}
      className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition ${
        dragging ? "border-brand-500 bg-brand-50" : "border-slate-300 bg-white"
      }`}
    >
      {progress ? (
        <>
          <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
          <p className="mt-3 text-sm text-slate-600">Uploading {progress.done} of {progress.total}…</p>
        </>
      ) : (
        <>
          <Upload className="h-8 w-8 text-slate-400" />
          <p className="mt-3 text-sm text-slate-600">Drag & drop photos here, or</p>
          <button type="button" onClick={() => input.current?.click()} className="abtn-primary mt-3">Choose photos</button>
          <p className="mt-2 text-xs text-slate-400">You can select many photos at once. Large photos are resized automatically.</p>
        </>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      <input ref={input} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handle(Array.from(e.target.files ?? []))} />
    </div>
  );
}
