import { shows, type Show } from "@/content/shows";
import { todayISO } from "./format";

export function upcomingShows(): Show[] {
  const today = todayISO();
  return shows.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

export function pastShows(): Show[] {
  const today = todayISO();
  return shows.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date));
}

export function getShow(slug: string) {
  return shows.find((s) => s.slug === slug);
}

export const ticketsEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY);
