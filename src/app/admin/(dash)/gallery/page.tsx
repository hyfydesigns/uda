import Link from "next/link";
import { asc, desc, eq, sql } from "drizzle-orm";
import { Images, Plus } from "lucide-react";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";

export const metadata = { title: "Photo Gallery" };

export default async function GalleryAdminPage() {
  const albums = await db
    .select({
      album: schema.albums,
      count: sql<number>`(select count(*) from ${schema.photos} where ${schema.photos.albumId} = ${schema.albums.id})`.mapWith(Number),
      first: sql<string | null>`(select ${schema.photos.url} from ${schema.photos} where ${schema.photos.albumId} = ${schema.albums.id} order by ${schema.photos.sortOrder}, ${schema.photos.id} limit 1)`,
    })
    .from(schema.albums)
    .orderBy(asc(schema.albums.sortOrder), desc(schema.albums.date), desc(schema.albums.id));
  void eq;
  return (
    <>
      <PageHeader
        title="Photo Gallery"
        description="Organize photos into albums. Albums can be linked to events."
        actions={<Link href="/admin/gallery/new" className="abtn-primary"><Plus className="h-4 w-4" /> New album</Link>}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map(({ album, count, first }) => {
          const cover = album.coverImage || first;
          return (
            <li key={album.id}>
              <Link href={`/admin/gallery/${album.id}`} className="card block overflow-hidden p-0 transition hover:border-brand-300 sm:p-0">
                <div className="flex aspect-[4/3] items-center justify-center bg-slate-100">
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={cover} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <Images className="h-10 w-10 text-slate-300" />
                  )}
                </div>
                <div className="p-4">
                  <p className="font-medium text-slate-900">{album.title}</p>
                  <p className="text-sm text-slate-500">
                    {count} photos {!album.published && <span className="ml-1 rounded bg-amber-100 px-1.5 text-xs text-amber-800">Hidden</span>}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
        {albums.length === 0 && <li className="text-sm text-slate-500">No albums yet.</li>}
      </ul>
    </>
  );
}
