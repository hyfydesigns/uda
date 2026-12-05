export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "item";
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Split text on blank lines into paragraphs. */
export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export type EventStatus = "current" | "upcoming" | "past";

/**
 * An event is "current" while it is happening. Events without an end time are
 * considered current for the rest of the day they start on (in the site timezone).
 */
export function eventStatus(
  e: { startsAt: Date; endsAt: Date | null },
  now: Date = new Date(),
  timeZone = "America/New_York",
): EventStatus {
  const start = e.startsAt.getTime();
  const end = e.endsAt ? e.endsAt.getTime() : endOfDayIn(e.startsAt, timeZone).getTime();
  if (now.getTime() < start) return "upcoming";
  if (now.getTime() <= end) return "current";
  return "past";
}

/** Returns the instant at 23:59:59.999 on the same calendar day as `d` in `timeZone`. */
export function endOfDayIn(d: Date, timeZone: string): Date {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const elapsedMs = ((get("hour") * 60 + get("minute")) * 60 + get("second")) * 1000 + d.getMilliseconds();
  return new Date(d.getTime() - elapsedMs + 24 * 60 * 60 * 1000 - 1);
}

export function formatDate(d: Date, timeZone: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    ...opts,
  }).format(d);
}

export function formatTime(d: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(d);
}

export function formatEventWhen(e: { startsAt: Date; endsAt: Date | null }, timeZone: string) {
  const startDay = formatDate(e.startsAt, timeZone);
  const startTime = formatTime(e.startsAt, timeZone);
  if (!e.endsAt) return `${startDay} · ${startTime}`;
  const endDay = formatDate(e.endsAt, timeZone);
  const endTime = formatTime(e.endsAt, timeZone);
  if (startDay === endDay) return `${startDay} · ${startTime.replace(/ [A-Z]+$/, "")} – ${endTime}`;
  return `${startDay}, ${startTime} – ${endDay}, ${endTime}`;
}

export function dateBadge(d: Date, timeZone: string) {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone, ...o }).format(d);
  return { month: f({ month: "short" }), day: f({ day: "numeric" }), year: f({ year: "numeric" }) };
}

function tzOffsetMs(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const asUtc = Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"), g("second"));
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

/** Converts a `datetime-local` value ("2026-12-24T18:00") in `timeZone` to a UTC Date. */
export function zonedLocalToDate(local: string, timeZone: string): Date | null {
  const m = local.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m) return null;
  const guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  let ts = guess - tzOffsetMs(new Date(guess), timeZone);
  ts = guess - tzOffsetMs(new Date(ts), timeZone);
  return new Date(ts);
}

/** Formats a Date as a `datetime-local` input value in `timeZone`. */
export function dateToZonedLocal(d: Date | null | undefined, timeZone: string): string {
  if (!d) return "";
  const shifted = new Date(d.getTime() + tzOffsetMs(d, timeZone));
  return shifted.toISOString().slice(0, 16);
}
