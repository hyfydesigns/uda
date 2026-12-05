"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";

export type ActionResult = { ok: boolean; message?: string; error?: string; at?: number };

/** Wraps an admin form with a save button and success / error feedback. */
export default function FormShell({
  action,
  children,
  submitLabel = "Save changes",
  className = "space-y-6",
}: {
  action: (prev: ActionResult, formData: FormData) => Promise<ActionResult>;
  children: React.ReactNode;
  submitLabel?: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false });
  // Hide the "Saved" note a few seconds after each save.
  const [hiddenAt, setHiddenAt] = useState<number | undefined>();
  const show = Boolean(state.at) && hiddenAt !== state.at;
  useEffect(() => {
    if (!state.at) return;
    const t = setTimeout(() => setHiddenAt(state.at), 4000);
    return () => clearTimeout(t);
  }, [state.at]);

  return (
    <form
      className={className}
      // Submit manually so React does not reset the (uncontrolled) inputs after saving or on errors.
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => formAction(fd));
      }}
    >
      {children}
      <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center gap-3 border-t border-slate-200 bg-slate-50/95 px-1 py-4 backdrop-blur">
        <button type="submit" className="abtn-primary" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {pending ? "Saving…" : submitLabel}
        </button>
        {show && state.ok && (
          <span className="inline-flex items-center gap-1.5 text-sm text-emerald-700" role="status">
            <CheckCircle2 className="h-4 w-4" /> {state.message || "Saved"}
          </span>
        )}
        {state.error && (
          <span className="text-sm text-red-700" role="alert">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
