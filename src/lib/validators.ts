export function cleanText(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function cleanSentence(value: unknown, max = 500) {
  const text = String(value ?? "")
    .replace(/\r\n|\r|\n/g, " ")
    .replace(/\t/g, " ");
  return text.replace(/^\s+|\s+$/g, "").slice(0, max);
}

export function cleanEmail(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: unknown) {
  const next = String(value ?? "");
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("\n")) {
    return "/desk";
  }
  return next;
}

export function sentenceReturn(value: unknown) {
  const text = String(value ?? "");
  if (text === "/admin/sentences" || text === "/sentences") return text;
  return "/sentences";
}
