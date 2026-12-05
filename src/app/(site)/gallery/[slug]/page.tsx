import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Gallery from "@/components/site/Lightbox";
import { getAlbumBySlug, getSettings } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getAlbumBySlug(slug);
  return { title: data ? data.album.title : "Album not found" };
}

export default async function AlbumPage({ params }: PageProps<"/gallery/[slug]">) {
  const { slug } = await params;
  const data = await getAlbumBySlug(slug);
  if (!data) notFound();
  const site = await getSettings("site");
  const { album, photos } = data;

  return (
    <>
      <section className="bg-brand-900 text-white">
        <div className="container-site py-14">
          <Link href="/gallery" className="inline-flex items-center gap-1 text-sm text-brand-200 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All albums
          </Link>
          <h1 className="mt-4 font-display text-4xl font-bold">{album.title}</h1>
          {album.date && <p className="mt-2 text-gold-300">{formatDate(album.date, site.timezone, { weekday: undefined })}</p>}
          {album.description && <p className="mt-4 max-w-2xl text-brand-100">{album.description}</p>}
        </div>
      </section>
      <section className="py-12">
        <div className="container-site">
          {photos.length ? (
            <Gallery photos={photos.map((p) => ({ id: p.id, url: p.url, caption: p.caption }))} />
          ) : (
            <p className="text-slate-600">No photos in this album yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
