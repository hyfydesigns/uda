"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Item = { id: number; url: string; caption: string };

export default function Gallery({ photos }: { photos: Item[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? null : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const current = index !== null ? photos[index] : null;

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <li key={p.id} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full overflow-hidden rounded-xl bg-brand-50 focus-visible:outline-2 focus-visible:outline-brand-600"
            >
              <Image
                src={p.url}
                alt={p.caption || "Gallery photo"}
                width={800}
                height={600}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
              />
            </button>
            {p.caption && <p className="mt-2 text-sm text-slate-600">{p.caption}</p>}
          </li>
        ))}
      </ul>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button type="button" onClick={close} className="absolute top-4 right-4 rounded-full p-2 text-white hover:bg-white/10" aria-label="Close">
            <X className="h-7 w-7" />
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => (e.stopPropagation(), step(-1))}
                className="absolute left-2 rounded-full p-2 text-white hover:bg-white/10 sm:left-6"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-9 w-9" />
              </button>
              <button
                type="button"
                onClick={(e) => (e.stopPropagation(), step(1))}
                className="absolute right-2 rounded-full p-2 text-white hover:bg-white/10 sm:right-6"
                aria-label="Next photo"
              >
                <ChevronRight className="h-9 w-9" />
              </button>
            </>
          )}
          <figure className="flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-[75vh] w-[90vw] max-w-5xl">
              <Image src={current.url} alt={current.caption || "Gallery photo"} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {current.caption} <span className="ml-2 text-white/50">{(index ?? 0) + 1} / {photos.length}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
