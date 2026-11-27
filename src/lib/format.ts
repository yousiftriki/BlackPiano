import { site } from "@/content/site";

const utc = (iso: string) => new Date(`${iso}T00:00:00Z`);

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions) {
  return utc(iso).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: site.currency.toUpperCase(),
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
