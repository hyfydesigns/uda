"use client";

import { useActionState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";

export default function ContactForm({ successMessage }: { successMessage: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { ok: false });

  if (state.ok) {
    return (
      <div className="mt-6 flex items-start gap-3 rounded-xl bg-emerald-50 p-5 text-emerald-800" role="status">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> <p>{successMessage}</p>
      </div>
    );
  }

  const field = "mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none";
  return (
    <form action={action} className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="c-name" className="text-sm font-semibold text-slate-700">Name</label>
        <input id="c-name" name="name" required maxLength={200} className={field} defaultValue={state.values?.name} />
      </div>
      <div>
        <label htmlFor="c-email" className="text-sm font-semibold text-slate-700">Email</label>
        <input id="c-email" name="email" type="email" required maxLength={200} className={field} defaultValue={state.values?.email} />
      </div>
      <div>
        <label htmlFor="c-phone" className="text-sm font-semibold text-slate-700">Phone <span className="font-normal text-slate-400">(optional)</span></label>
        <input id="c-phone" name="phone" type="tel" maxLength={50} className={field} defaultValue={state.values?.phone} />
      </div>
      <div>
        <label htmlFor="c-subject" className="text-sm font-semibold text-slate-700">Subject <span className="font-normal text-slate-400">(optional)</span></label>
        <input id="c-subject" name="subject" maxLength={200} className={field} defaultValue={state.values?.subject} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="text-sm font-semibold text-slate-700">Message</label>
        <textarea id="c-message" name="message" required rows={5} maxLength={5000} className={field} defaultValue={state.values?.message} />
      </div>
      {/* Honeypot field for bots */}
      <div className="hidden" aria-hidden>
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {state.error && <p className="text-sm text-red-700 sm:col-span-2" role="alert">{state.error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="btn-primary px-8">
          <Send className="h-4 w-4" /> {pending ? "Sending…" : "Submit"}
        </button>
      </div>
    </form>
  );
}
