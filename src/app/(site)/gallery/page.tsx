import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { getAlbums, getSettings } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Photo Gallery" };

export default async function GalleryPage() {
  const [site, albums] = await Promise.all([getSettings("site"), getAlbums()]);
  return (
    <>
      <PageHero title="Photo Gallery" subtitle="Moments from our events, programs and community gatherings." />
      <section className="py-16">
        <div className="container-site">
          {albums.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((a) => (
                <Link key={a.id} href={`/gallery/${a.slug}`} className="group block overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:shadow-md">
                  <div className="relative aspect-[4/3] bg-brand-50">
                    {a.cover ? (
                      <Image src={a.cover} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                      <Images className="absolute inset-0 m-auto h-12 w-12 text-brand-300" />
                    )}
                    <span className="absolute right-3 bottom-3 rounded-full bg-brand-950/80 px-3 py-1 text-xs font-semibold text-white">
                      {a.photoCount} photos
                    </span>
                  </div>
                  <div className="p-5">
                    <h2 className="font-display text-xl font-bold text-brand-900">{a.title}</h2>
                    {a.date && <p className="mt-1 text-sm text-gold-600">{formatDate(a.date, site.timezone, { weekday: undefined })}</p>}
                    {a.description && <p className="mt-2 line-clamp-2 text-slate-600">{a.description}</p>}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-slate-600">Photos will be added soon.</p>
          )}
        </div>
      </section>
    </>
  );
}
