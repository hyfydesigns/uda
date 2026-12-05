import { asc } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import PageHeader from "@/components/admin/PageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteUser } from "../../actions";
import { AddUserForm, PasswordForm } from "./UserForms";

export const metadata = { title: "Admin Users" };

export default async function UsersPage() {
  const me = await requireAdmin();
  const users = await db.select().from(schema.users).orderBy(asc(schema.users.id));
  return (
    <>
      <PageHeader title="Admin Users" description="People who can sign in and edit the website." />
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card">
          <h2 className="font-semibold text-slate-900">Current admins</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {users.map((u) => (
              <li key={u.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-800">{u.name || u.email}</p>
                  <p className="truncate text-sm text-slate-500">{u.email}</p>
                </div>
                {u.id === me.uid ? (
                  <span className="text-xs text-slate-400">You</span>
                ) : (
                  <DeleteButton action={deleteUser} id={u.id} compact confirmText={`Remove admin access for ${u.email}?`} />
                )}
              </li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2 className="mb-4 font-semibold text-slate-900">Add an admin</h2>
          <AddUserForm />
        </section>
        <section className="card lg:col-span-2">
          <h2 className="mb-4 font-semibold text-slate-900">Change your password</h2>
          <PasswordForm />
        </section>
      </div>
    </>
  );
}
