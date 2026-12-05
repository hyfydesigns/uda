import "server-only";
import path from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { slugify } from "./utils";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"]);
export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

export function uploadDir() {
  return path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.UPLOAD_DIR || "uploads");
}

/**
 * Stores an uploaded image and returns its public URL.
 * Uses Vercel Blob when BLOB_READ_WRITE_TOKEN is set, otherwise the local UPLOAD_DIR
 * (served by /api/files/[...path]; on Railway point UPLOAD_DIR at a mounted volume).
 */
export async function saveUpload(file: File, folder = "uploads"): Promise<string> {
  if (!ALLOWED.has(file.type)) throw new Error(`Unsupported file type: ${file.type || "unknown"}`);
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is too large (max 15 MB).");

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const base = slugify(file.name.replace(/\.[^.]+$/, "")).slice(0, 40);
  const name = `${base}-${randomBytes(4).toString("hex")}.${ext}`;
  const safeFolder = slugify(folder);

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`${safeFolder}/${name}`, file, { access: "public", contentType: file.type });
    return blob.url;
  }

  const dir = path.join(uploadDir(), safeFolder);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return `/api/files/${safeFolder}/${name}`;
}
