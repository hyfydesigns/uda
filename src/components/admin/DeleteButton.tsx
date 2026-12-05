"use client";

import { Trash2 } from "lucide-react";

/** A small form that asks for confirmation before calling a server action. */
export default function DeleteButton({
  action,
  id,
  label = "Delete",
  confirmText = "Delete this item? This cannot be undone.",
  compact,
}: {
  action: (formData: FormData) => Promise<void>;
  id: number | string;
  label?: string;
  confirmText?: string;
  compact?: boolean;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="abtn-danger" title={label} aria-label={label}>
        <Trash2 className="h-4 w-4" />
        {!compact && label}
      </button>
    </form>
  );
}
