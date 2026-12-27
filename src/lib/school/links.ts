// Contact links are only built from details the school has entered; empty details give null
// so the UI can show a setup message instead of an invented number or account.
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function whatsappLink(number: string, message: string): string | null {
  const digits = digitsOnly(number);
  if (digits.length < 10) return null;
  const full = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`;
}

export function callLink(phone: string): string | null {
  const digits = digitsOnly(phone);
  if (digits.length < 10) return null;
  return `tel:${phone.trim().startsWith("+") ? "+" : ""}${digits}`;
}

export function externalLink(url: string): string | null {
  const trimmed = url.trim();
  return /^https?:\/\/\S+\.\S+/i.test(trimmed) ? trimmed : null;
}

export function isInternalPath(link: string): boolean {
  return link.startsWith("/") && !link.startsWith("//");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso || "Date to be announced";
  const month = MONTHS[Number(m[2]) - 1] ?? "";
  return `${Number(m[3])} ${month} ${m[1]}`;
}

export function dateParts(iso: string): { day: string; month: string; year: string } {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return { day: "–", month: "TBA", year: "" };
  return { day: String(Number(m[3])), month: MONTHS[Number(m[2]) - 1] ?? "", year: m[1] ?? "" };
}

export function todayIso(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.round(Math.random() * 1e6)}`;
}
