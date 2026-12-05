"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, ne } from "drizzle-orm";
import { db, schema } from "@/db";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { defaultSettings, type SettingsKey } from "@/lib/content-defaults";
import { slugify, zonedLocalToDate } from "@/lib/utils";
import type { ActionResult } from "@/components/admin/FormShell";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const int = (fd: FormData, k: string) => Number.parseInt(str(fd, k), 10) || 0;
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
const ok = (message = "Saved"): ActionResult => ({ ok: true, message, at: Date.now() });
const fail = (error: string): ActionResult => ({ ok: false, error, at: Date.now() });

function refreshSite() {
  revalidatePath("/", "layout");
}

async function uniqueSlug(table: typeof schema.events | typeof schema.albums, base: string, exceptId?: number) {
  const root = slugify(base);
  let slug = root;
  for (let i = 2; ; i++) {
    const rows = await db
      .select({ id: table.id })
      .from(table)
      .where(exceptId ? and(eq(table.slug, slug), ne(table.id, exceptId)) : eq(table.slug, slug))
      .limit(1);
    if (!rows.length) return slug;
    slug = `${root}-${i}`;
  }
}

// ───────────────────────── Auth ─────────────────────────

export async function login(_prev: { error?: string }, fd: FormData): Promise<{ error?: string }> {
  const email = str(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email)).limit(1);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return { error: "Invalid email or password." };
  }
  await createSession({ uid: user.id, email: user.email, name: user.name });
  const next = str(fd, "next");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

// ───────────────────────── Site content ─────────────────────────

export async function saveSettings(key: SettingsKey, _prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  if (!(key in defaultSettings)) return fail("Unknown section");
  const current = await getSettings(key);
  const next: Record<string, string> = { ...(current as Record<string, string>) };
  for (const field of Object.keys(defaultSettings[key])) {
    if (fd.has(field)) next[field] = String(fd.get(field) ?? "");
  }
  await db
    .insert(schema.settings)
    .values({ key, value: next })
    .onConflictDoUpdate({ target: schema.settings.key, set: { value: next, updatedAt: new Date() } });
  refreshSite();
  return ok("Content saved");
}

// ───────────────────────── Leadership ─────────────────────────

function memberValues(fd: FormData) {
  return {
    name: str(fd, "name"),
    title: str(fd, "title"),
    email: str(fd, "email"),
    photo: str(fd, "photo"),
    bio: str(fd, "bio"),
    group: str(fd, "group") === "trustee" ? "trustee" : "executive",
    sortOrder: int(fd, "sortOrder"),
    visible: bool(fd, "visible"),
  };
}

export async function createMember(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = memberValues(fd);
  if (!v.name) return fail("Name is required");
  await db.insert(schema.members).values(v);
  refreshSite();
  redirect("/admin/leadership");
}

export async function updateMember(id: number, _prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = memberValues(fd);
  if (!v.name) return fail("Name is required");
  await db.update(schema.members).set(v).where(eq(schema.members.id, id));
  refreshSite();
  return ok();
}

export async function deleteMember(fd: FormData) {
  await requireAdmin();
  await db.delete(schema.members).where(eq(schema.members.id, int(fd, "id")));
  refreshSite();
  redirect("/admin/leadership");
}

// ───────────────────────── Services ─────────────────────────

function serviceValues(fd: FormData) {
  return { title: str(fd, "title"), description: str(fd, "description"), image: str(fd, "image"), sortOrder: int(fd, "sortOrder") };
}

export async function createService(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = serviceValues(fd);
  if (!v.title) return fail("Title is required");
  await db.insert(schema.services).values(v);
  refreshSite();
  redirect("/admin/services");
}

export async function updateService(id: number, _prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = serviceValues(fd);
  if (!v.title) return fail("Title is required");
  await db.update(schema.services).set(v).where(eq(schema.services.id, id));
  refreshSite();
  return ok();
}

export async function deleteService(fd: FormData) {
  await requireAdmin();
  await db.delete(schema.services).where(eq(schema.services.id, int(fd, "id")));
  refreshSite();
  redirect("/admin/services");
}

// ───────────────────────── Events ─────────────────────────

async function eventValues(fd: FormData) {
  const { timezone } = await getSettings("site");
  const startsAt = zonedLocalToDate(str(fd, "startsAt"), timezone);
  const endsAt = str(fd, "endsAt") ? zonedLocalToDate(str(fd, "endsAt"), timezone) : null;
  return {
    title: str(fd, "title"),
    summary: str(fd, "summary"),
    description: str(fd, "description"),
    location: str(fd, "location"),
    image: str(fd, "image"),
    registrationUrl: str(fd, "registrationUrl"),
    published: bool(fd, "published"),
    startsAt,
    endsAt,
  };
}

export async function createEvent(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = await eventValues(fd);
  if (!v.title) return fail("Title is required");
  if (!v.startsAt) return fail("Start date and time are required");
  if (v.endsAt && v.endsAt < v.startsAt) return fail("End time must be after the start time");
  const slug = await uniqueSlug(schema.events, str(fd, "slug") || v.title);
  const [row] = await db
    .insert(schema.events)
    .values({ ...v, startsAt: v.startsAt, slug })
    .returning({ id: schema.events.id });
  refreshSite();
  redirect(`/admin/events/${row.id}`);
}

export async function updateEvent(id: number, _prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = await eventValues(fd);
  if (!v.title) return fail("Title is required");
  if (!v.startsAt) return fail("Start date and time are required");
  if (v.endsAt && v.endsAt < v.startsAt) return fail("End time must be after the start time");
  const slug = await uniqueSlug(schema.events, str(fd, "slug") || v.title, id);
  await db
    .update(schema.events)
    .set({ ...v, startsAt: v.startsAt, slug })
    .where(eq(schema.events.id, id));
  refreshSite();
  return ok("Event saved");
}

export async function deleteEvent(fd: FormData) {
  await requireAdmin();
  await db.delete(schema.events).where(eq(schema.events.id, int(fd, "id")));
  refreshSite();
  redirect("/admin/events");
}

// ───────────────────────── Gallery ─────────────────────────

function albumValues(fd: FormData) {
  const date = str(fd, "date");
  return {
    title: str(fd, "title"),
    description: str(fd, "description"),
    coverImage: str(fd, "coverImage"),
    eventId: int(fd, "eventId") || null,
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T12:00:00Z`) : null,
    published: bool(fd, "published"),
    sortOrder: int(fd, "sortOrder"),
  };
}

export async function createAlbum(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = albumValues(fd);
  if (!v.title) return fail("Title is required");
  const slug = await uniqueSlug(schema.albums, v.title);
  const [row] = await db
    .insert(schema.albums)
    .values({ ...v, slug })
    .returning({ id: schema.albums.id });
  refreshSite();
  redirect(`/admin/gallery/${row.id}`);
}

export async function updateAlbum(id: number, _prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const v = albumValues(fd);
  if (!v.title) return fail("Title is required");
  const slug = await uniqueSlug(schema.albums, str(fd, "slug") || v.title, id);
  await db
    .update(schema.albums)
    .set({ ...v, slug })
    .where(eq(schema.albums.id, id));
  refreshSite();
  return ok("Album saved");
}

export async function deleteAlbum(fd: FormData) {
  await requireAdmin();
  await db.delete(schema.albums).where(eq(schema.albums.id, int(fd, "id")));
  refreshSite();
  redirect("/admin/gallery");
}

export async function addPhotos(albumId: number, urls: string[]) {
  await requireAdmin();
  const clean = urls.map((u) => u.trim()).filter(Boolean);
  if (!clean.length) return;
  const existing = await db.select({ id: schema.photos.id }).from(schema.photos).where(eq(schema.photos.albumId, albumId));
  await db.insert(schema.photos).values(clean.map((url, i) => ({ albumId, url, sortOrder: existing.length + i })));
  refreshSite();
  revalidatePath(`/admin/gallery/${albumId}`);
}

export async function savePhotos(albumId: number, _prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const ids = fd.getAll("photoId").map((v) => Number(v));
  for (const id of ids) {
    await db
      .update(schema.photos)
      .set({ caption: str(fd, `caption-${id}`), sortOrder: int(fd, `order-${id}`) })
      .where(and(eq(schema.photos.id, id), eq(schema.photos.albumId, albumId)));
  }
  refreshSite();
  return ok("Photos saved");
}

export async function deletePhoto(fd: FormData) {
  await requireAdmin();
  const id = int(fd, "id");
  const [row] = await db
    .delete(schema.photos)
    .where(eq(schema.photos.id, id))
    .returning({ albumId: schema.photos.albumId });
  refreshSite();
  if (row) revalidatePath(`/admin/gallery/${row.albumId}`);
}

export async function setAlbumCover(fd: FormData) {
  await requireAdmin();
  const albumId = int(fd, "albumId");
  await db.update(schema.albums).set({ coverImage: str(fd, "url") }).where(eq(schema.albums.id, albumId));
  refreshSite();
  revalidatePath(`/admin/gallery/${albumId}`);
}

// ───────────────────────── Messages ─────────────────────────

export async function toggleMessageRead(fd: FormData) {
  await requireAdmin();
  await db
    .update(schema.messages)
    .set({ read: fd.get("read") === "true" })
    .where(eq(schema.messages.id, int(fd, "id")));
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(fd: FormData) {
  await requireAdmin();
  await db.delete(schema.messages).where(eq(schema.messages.id, int(fd, "id")));
  revalidatePath("/admin", "layout");
}

// ───────────────────────── Users ─────────────────────────

export async function createUser(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  await requireAdmin();
  const email = str(fd, "email").toLowerCase();
  const name = str(fd, "name");
  const password = String(fd.get("password") ?? "");
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail("Enter a valid email");
  if (password.length < 10) return fail("Password must be at least 10 characters");
  const exists = await db.select({ id: schema.users.id }).from(schema.users).where(eq(schema.users.email, email));
  if (exists.length) return fail("A user with that email already exists");
  await db.insert(schema.users).values({ email, name, passwordHash: await bcrypt.hash(password, 12) });
  revalidatePath("/admin/users");
  return ok(`Added ${email}`);
}

export async function deleteUser(fd: FormData) {
  const me = await requireAdmin();
  const id = int(fd, "id");
  if (id === me.uid) return; // cannot delete yourself
  await db.delete(schema.users).where(eq(schema.users.id, id));
  revalidatePath("/admin/users");
}

export async function changePassword(_prev: ActionResult, fd: FormData): Promise<ActionResult> {
  const me = await requireAdmin();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  if (next.length < 10) return fail("New password must be at least 10 characters");
  if (next !== String(fd.get("confirm") ?? "")) return fail("Passwords do not match");
  const [user] = await db.select().from(schema.users).where(eq(schema.users.id, me.uid));
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) return fail("Current password is incorrect");
  await db
    .update(schema.users)
    .set({ passwordHash: await bcrypt.hash(next, 12) })
    .where(eq(schema.users.id, me.uid));
  return ok("Password updated");
}
