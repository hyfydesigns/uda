"use client";

import { Star, Trash2 } from "lucide-react";
import FormShell from "@/components/admin/FormShell";
import type { Photo } from "@/db/schema";
import { deletePhoto, savePhotos, setAlbumCover } from "../../actions";

export default function PhotoGrid({ albumId, photos, cover }: { albumId: number; photos: Photo[]; cover: string }) {
  if (!photos.length) return <p className="text-sm text-slate-500">No photos yet. Upload some above.</p>;
  return (
    <>
      {/* Per-photo actions live outside the captions form (forms cannot be nested). */}
      {photos.map((p) => (
        <form key={`del-${p.id}`} id={`del-${p.id}`} action={deletePhoto} onSubmit={(e) => { if (!confirm("Delete this photo?")) e.preventDefault(); }}>
          <input type="hidden" name="id" value={p.id} />
        </form>
      ))}
      {photos.map((p) => (
        <form key={`cov-${p.id}`} id={`cov-${p.id}`} action={setAlbumCover}>
          <input type="hidden" name="albumId" value={albumId} />
          <input type="hidden" name="url" value={p.url} />
        </form>
      ))}
      <FormShell action={savePhotos.bind(null, albumId)} submitLabel="Save captions & order">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <li key={p.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <input type="hidden" name="photoId" value={p.id} />
              <div className="relative aspect-[4/3] bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt="" className="h-full w-full object-cover" loading="lazy" />
                {cover === p.url && (
                  <span className="absolute top-2 left-2 rounded-full bg-gold-400 px-2 py-0.5 text-xs font-bold text-brand-950">Cover</span>
                )}
              </div>
              <div className="space-y-2 p-3">
                <input name={`caption-${p.id}`} defaultValue={p.caption} placeholder="Caption" className="input" aria-label="Caption" />
                <div className="flex items-center gap-2">
                  <input name={`order-${p.id}`} type="number" defaultValue={p.sortOrder} className="input w-20" aria-label="Order" title="Order" />
                  <button type="submit" form={`cov-${p.id}`} className="abtn-secondary px-2.5" title="Use as album cover">
                    <Star className="h-4 w-4" />
                  </button>
                  <button type="submit" form={`del-${p.id}`} className="abtn-danger ml-auto px-2.5" title="Delete photo" aria-label="Delete photo">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </FormShell>
    </>
  );
}
