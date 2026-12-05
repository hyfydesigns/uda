import "server-only";
import { and, asc, desc, eq, gte, lt, or, isNull, isNotNull, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { defaultSettings, type SettingsKey, type SettingsMap } from "./content-defaults";
import { eventStatus, endOfDayIn } from "./utils";

export async function getSettings<K extends SettingsKey>(key: K): Promise<SettingsMap[K]> {
  const rows = await db.select().from(schema.settings).where(eq(schema.settings.key, key)).limit(1);
  const stored = (rows[0]?.value ?? {}) as Partial<SettingsMap[K]>;
  return { ...defaultSettings[key], ...stored };
}

export async function getAllSettings(): Promise<SettingsMap> {
  const rows = await db.select().from(schema.settings);
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const out = {} as Record<string, unknown>;
  for (const key of Object.keys(defaultSettings) as SettingsKey[]) {
    out[key] = { ...defaultSettings[key], ...((map[key] as object) ?? {}) };
  }
  return out as SettingsMap;
}

export async function getMembers(group?: string) {
  return db
    .select()
    .from(schema.members)
    .where(
      group
        ? and(eq(schema.members.group, group), eq(schema.members.visible, true))
        : eq(schema.members.visible, true),
    )
    .orderBy(asc(schema.members.sortOrder), asc(schema.members.id));
}

export async function getServices() {
  return db.select().from(schema.services).orderBy(asc(schema.services.sortOrder), asc(schema.services.id));
}

/** Published events grouped by status relative to now. */
export async function getEventsByStatus(timeZone: string) {
  const all = await db
    .select()
    .from(schema.events)
    .where(eq(schema.events.published, true))
    .orderBy(asc(schema.events.startsAt));
  const now = new Date();
  const current = all.filter((e) => eventStatus(e, now, timeZone) === "current");
  const upcoming = all.filter((e) => eventStatus(e, now, timeZone) === "upcoming");
  const past = all.filter((e) => eventStatus(e, now, timeZone) === "past").reverse();
  return { current, upcoming, past };
}

/** Events happening now first, then the soonest upcoming. */
export async function getUpcomingEvents(limit: number, timeZone: string) {
  const { current, upcoming } = await getEventsByStatus(timeZone);
  return [...current, ...upcoming].slice(0, limit);
}

export async function getEventBySlug(slug: string) {
  const rows = await db
    .select()
    .from(schema.events)
    .where(and(eq(schema.events.slug, slug), eq(schema.events.published, true)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getAlbums(limit?: number) {
  const q = db
    .select({
      album: schema.albums,
      photoCount: sql<number>`(select count(*) from ${schema.photos} where ${schema.photos.albumId} = ${schema.albums.id})`.mapWith(Number),
      firstPhoto: sql<string | null>`(select ${schema.photos.url} from ${schema.photos} where ${schema.photos.albumId} = ${schema.albums.id} order by ${schema.photos.sortOrder}, ${schema.photos.id} limit 1)`,
    })
    .from(schema.albums)
    .where(eq(schema.albums.published, true))
    .orderBy(asc(schema.albums.sortOrder), desc(schema.albums.date), desc(schema.albums.id));
  const rows = limit ? await q.limit(limit) : await q;
  return rows.map((r) => ({ ...r.album, photoCount: r.photoCount, cover: r.album.coverImage || r.firstPhoto || "" }));
}

export async function getAlbumBySlug(slug: string) {
  const rows = await db
    .select()
    .from(schema.albums)
    .where(and(eq(schema.albums.slug, slug), eq(schema.albums.published, true)))
    .limit(1);
  const album = rows[0];
  if (!album) return null;
  const photos = await db
    .select()
    .from(schema.photos)
    .where(eq(schema.photos.albumId, album.id))
    .orderBy(asc(schema.photos.sortOrder), asc(schema.photos.id));
  return { album, photos };
}

export async function getRecentPhotos(limit: number) {
  return db
    .select({ photo: schema.photos, albumSlug: schema.albums.slug, albumTitle: schema.albums.title })
    .from(schema.photos)
    .innerJoin(schema.albums, eq(schema.photos.albumId, schema.albums.id))
    .where(eq(schema.albums.published, true))
    .orderBy(desc(schema.photos.createdAt), desc(schema.photos.id))
    .limit(limit);
}

export async function getAlbumsForEvent(eventId: number) {
  return db
    .select()
    .from(schema.albums)
    .where(and(eq(schema.albums.eventId, eventId), eq(schema.albums.published, true)));
}

// re-export helpers some admin pages use
export { and, asc, desc, eq, gte, lt, or, isNull, isNotNull, sql, endOfDayIn };
