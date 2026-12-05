import { isoDate } from "@/lib/dates";

export function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatStamp(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

export function formatMonth(key: string) {
  const [year, month] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1, 12, 0, 0)));
}

export function roleLabel(role: string) {
  if (role === "ADMIN") return "Admin";
  if (role === "STAFF") return "Staff";
  return "Member";
}

export function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function readQuery(searchParams: Promise<Record<string, string | string[] | undefined>>) {
  const raw = await searchParams;
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    const single = one(value);
    if (typeof single === "string") out[key] = single;
  }
  return out;
}

export function dayLabel(date: Date) {
  return isoDate(date);
}
