"use client";

import FormShell from "@/components/admin/FormShell";
import Field from "@/components/admin/Field";
import { changePassword, createUser } from "../../actions";

export function AddUserForm() {
  return (
    <FormShell action={createUser} submitLabel="Add admin" className="space-y-4">
      <Field name="name" label="Name" />
      <Field name="email" label="Email" type="email" required />
      <Field name="password" label="Temporary password" type="password" required help="At least 10 characters. Ask them to change it after signing in." />
    </FormShell>
  );
}

export function PasswordForm() {
  return (
    <FormShell action={changePassword} submitLabel="Update password" className="grid gap-4 md:grid-cols-3">
      <Field name="current" label="Current password" type="password" required />
      <Field name="next" label="New password" type="password" required />
      <Field name="confirm" label="Confirm new password" type="password" required />
    </FormShell>
  );
}
