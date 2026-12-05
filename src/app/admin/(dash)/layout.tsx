import type { Metadata } from "next";
import { eq, count } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import AdminNav from "./AdminNav";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { default: "Admin", template: "%s | Admin" }, robots: { index: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const session = await requireAdmin();
  const [{ unread }] = await db.select({ unread: count() }).from(schema.messages).where(eq(schema.messages.read, false));
  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <AdminNav user={session.name || session.email} unread={unread} />
      <div className="min-w-0 flex-1">
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
