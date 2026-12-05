// Donation processing.
//
// The association has not chosen a processor yet. Until then the donate page supports:
//   1. A hosted donation link (Admin → Site Content → Donate → "Donation link"). The placeholders
//      {amount} and {frequency} in the link are replaced with the donor's selection, e.g.
//      https://www.paypal.com/donate?hosted_button_id=XXXX&amount={amount}
//   2. An embed code / widget supplied by the processor (Givebutter, Zeffy, Donorbox, PayPal…).
//   3. Neither — the page shows the "coming soon" message and other ways to give.
//
// For a fully integrated processor (e.g. Stripe Checkout), add a server route that creates a
// checkout session and point DonateWidget at it — see buildDonationUrl below.

export type Frequency = "one-time" | "monthly";

export function parseAmounts(input: string): number[] {
  return input
    .split(/[,\s]+/)
    .map((s) => Number(s.replace(/[^0-9.]/g, "")))
    .filter((n) => Number.isFinite(n) && n > 0)
    .slice(0, 8);
}

export function buildDonationUrl(template: string, amount: number | null, frequency: Frequency): string {
  return template
    .replaceAll("{amount}", amount ? String(amount) : "")
    .replaceAll("{frequency}", frequency);
}
