import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, desc, eq } from "drizzle-orm";
import { ExternalLink } from "lucide-react";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteAlbum, updateAlbum } from "../../../actions";
import AlbumForm from "../AlbumForm";
import PhotoUploader from "../PhotoUploader";
import PhotoGrid from "../PhotoGrid";

export const metadata = { title: "Edit album" };

export default async function EditAlbumPage({ params }: PageProps<"/admin/gallery/[id]">) {
  const { id } = await params;
  const [album] = await db.select().from(schema.albums).where(eq(schema.albums.id, Number(id)));
  if (!album) notFound();
  const [photos, events] = await Promise.all([
    db.select().from(schema.photos).where(eq(schema.photos.albumId, album.id)).orderBy(asc(schema.photos.sortOrder), asc(schema.photos.id)),
    db.select({ id: schema.events.id, title: schema.events.title }).from(schema.events).orderBy(desc(schema.events.startsAt)),
  ]);
  return (
    <>
      <PageHeader
        title={album.title}
        back={{ href: "/admin/gallery", label: "Gallery" }}
        actions={
          <>
            <Link href={`/gallery/${album.slug}`} target="_blank" className="abtn-secondary"><ExternalLink className="h-4 w-4" /> View</Link>
            <DeleteButton action={deleteAlbum} id={album.id} label="Delete album" confirmText={`Delete "${album.title}" and all ${photos.length} photos in it?`} />
          </>
        }
      />
      <section className="mb-8">
        <h2 className="mb-3 font-semibold text-slate-800">Photos ({photos.length})</h2>
        <PhotoUploader albumId={album.id} />
        <div className="mt-6">
          <PhotoGrid albumId={album.id} photos={photos} cover={album.coverImage || photos[0]?.url || ""} />
        </div>
      </section>
      <section>
        <h2 className="mb-3 font-semibold text-slate-800">Album details</h2>
        <div className="card">
          <AlbumForm
            action={updateAlbum.bind(null, album.id)}
            events={events}
            values={{ ...album, date: album.date ? album.date.toISOString().slice(0, 10) : "" }}
          />
        </div>
      </section>
    </>
  );
}
