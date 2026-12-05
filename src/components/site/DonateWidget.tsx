"use client";

import { useState } from "react";
import { Heart, Info } from "lucide-react";
import { buildDonationUrl, type Frequency } from "@/lib/donations";
import { cn } from "@/lib/utils";

export default function DonateWidget({
  amounts,
  donationUrl,
  buttonLabel,
  comingSoonMessage,
}: {
  amounts: number[];
  donationUrl: string;
  buttonLabel: string;
  comingSoonMessage: string;
}) {
  const [frequency, setFrequency] = useState<Frequency>("one-time");
  const [selected, setSelected] = useState<number | null>(amounts[1] ?? amounts[0] ?? null);
  const [custom, setCustom] = useState("");
  const amount = custom ? Number(custom) : selected;
  const enabled = Boolean(donationUrl);

  return (
    <div className="mt-6">
      <div className="grid grid-cols-2 rounded-full bg-brand-50 p-1" role="radiogroup" aria-label="Donation frequency">
        {(["one-time", "monthly"] as const).map((f) => (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={frequency === f}
            onClick={() => setFrequency(f)}
            className={cn(
              "rounded-full py-2 text-sm font-semibold capitalize transition",
              frequency === f ? "bg-brand-700 text-white shadow" : "text-brand-800",
            )}
          >
            {f === "one-time" ? "One-time" : "Monthly"}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3" role="radiogroup" aria-label="Donation amount">
        {amounts.map((a) => (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={!custom && selected === a}
            onClick={() => {
              setSelected(a);
              setCustom("");
            }}
            className={cn(
              "rounded-xl border-2 py-3 text-lg font-bold transition",
              !custom && selected === a
                ? "border-brand-700 bg-brand-700 text-white"
                : "border-brand-100 text-brand-900 hover:border-brand-300",
            )}
          >
            ${a.toLocaleString()}
          </button>
        ))}
        <label className="relative col-span-3 sm:col-span-1">
          <span className="sr-only">Custom amount</span>
          <span className="absolute top-1/2 left-3 -translate-y-1/2 font-bold text-slate-400">$</span>
          <input
            type="number"
            min={1}
            inputMode="decimal"
            placeholder="Other"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className="h-full w-full rounded-xl border-2 border-brand-100 py-3 pr-3 pl-7 text-lg font-bold focus:border-brand-700 focus:outline-none"
          />
        </label>
      </div>

      {enabled ? (
        <a
          href={buildDonationUrl(donationUrl, amount && amount > 0 ? amount : null, frequency)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold mt-6 w-full py-4 text-base"
        >
          <Heart className="h-5 w-5" /> {buttonLabel}
          {amount && amount > 0 ? ` $${amount.toLocaleString()}` : ""}
          {frequency === "monthly" ? " / month" : ""}
        </a>
      ) : (
        <>
          <button type="button" disabled className="btn-gold mt-6 w-full cursor-not-allowed py-4 text-base">
            <Heart className="h-5 w-5" /> {buttonLabel}
          </button>
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-gold-100 p-4 text-sm text-brand-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0" /> {comingSoonMessage}
          </p>
        </>
      )}
    </div>
  );
}
