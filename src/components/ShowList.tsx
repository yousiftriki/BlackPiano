import Link from "next/link";
import type { Show } from "@/content/shows";
import { formatDate } from "@/lib/format";

const statusLabel: Record<Show["status"], string> = {
  "on-sale": "Tickets",
  "sold-out": "Sold out",
  announced: "On sale soon",
};

export function ShowList({ shows, past = false }: { shows: Show[]; past?: boolean }) {
  if (!shows.length) return <p className="empty">New dates soon.</p>;

  return (
    <ul className="show-list">
      {shows.map((show) => (
        <li key={show.slug}>
          <Link href={`/shows/${show.slug}`} className="show-row">
            <span className="show-row__date">
              <span className="show-row__day">{formatDate(show.date, { day: "2-digit" })}</span>
              <span className="show-row__month">
                {formatDate(show.date, past ? { month: "short", year: "numeric" } : { month: "short", weekday: "short" })}
              </span>
            </span>
            <span className="show-row__main">
              <span className="show-row__title">{show.title}</span>
              <span className="show-row__lineup">{show.lineup.join(" · ")}</span>
            </span>
            <span className="show-row__where">
              <span>{show.venue}</span>
              <span>{show.city}</span>
            </span>
            {!past && (
              <span className={`pill pill--${show.status}`}>
                {statusLabel[show.status]}
                {show.status === "on-sale" && <span aria-hidden> →</span>}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
