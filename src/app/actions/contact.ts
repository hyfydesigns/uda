"use server";

import { z } from "zod";
import { db, schema } from "@/db";

export type ContactState = {
  ok: boolean;
  error?: string;
  values?: Record<string, string>;
};

const Contact = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(200),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z.string().trim().max(50).default(""),
  subject: z.string().trim().max(200).default(""),
  message: z.string().trim().min(1, "Please enter a message.").max(5000),
});

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(
    ["name", "email", "phone", "subject", "message"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  // Silently accept bot submissions that fill the honeypot.
  if (String(formData.get("website") ?? "")) return { ok: true };
  const parsed = Contact.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message, values: raw };
  await db.insert(schema.messages).values(parsed.data);
  return { ok: true };
}
