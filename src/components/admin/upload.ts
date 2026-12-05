"use client";

const MAX_DIMENSION = 2000;

/** Downscale large photos in the browser so uploads stay small and fast (and fit serverless limits). */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 600 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 3 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const keepPng = file.type === "image/png" && file.size < 2 * 1024 * 1024;
    const type = keepPng ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.86));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + (keepPng ? ".png" : ".jpg");
    return new File([blob], name, { type });
  } catch {
    return file;
  }
}

export async function uploadImages(files: File[], folder: string, onProgress?: (done: number) => void): Promise<string[]> {
  const urls: string[] = [];
  for (const original of files) {
    const file = await shrink(original);
    const body = new FormData();
    body.append("file", file);
    body.append("folder", folder);
    const res = await fetch("/api/admin/upload", { method: "POST", body });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || `Upload failed (${res.status})`);
    urls.push(json.urls[0]);
    onProgress?.(urls.length);
  }
  return urls;
}
