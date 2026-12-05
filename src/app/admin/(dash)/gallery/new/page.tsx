import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import PageHeader from "@/components/admin/PageHeader";
import { createAlbum } from "../../../actions";
import AlbumForm from "../AlbumForm";

export const metadata = { title: "New album" };

export default async function NewAlbumPage() {
  const events = await db.select({ id: schema.events.id, title: schema.events.title }).from(schema.events).orderBy(desc(schema.events.startsAt));
  return (
    <>
      <PageHeader title="New album" description="Create the album, then add photos to it." back={{ href: "/admin/gallery", label: "Gallery" }} />
      <div className="card"><AlbumForm action={createAlbum} events={events} /></div>
    </>
  );
}
