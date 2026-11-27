import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media } from "@/components/Media";
import { TicketPurchase } from "@/components/TicketPurchase";
import { shows } from "@/content/shows";
import { formatDate, todayISO } from "@/lib/format";
import { getShow, ticketsEnabled } from "@/lib/shows";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

export function generateStaticParams() {
  return shows.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const show = getShow((await params).slug);
  return { title: show?.title ?? "Show" };
}

export default async function ShowPage({ params }: Props) {
  const show = getShow((await params).slug);
  if (!show) notFound();
  const isPast = show.date < todayISO();

  return (
    <div className="page">
      <Link href="/shows" className="back">
        <span aria-hidden>←</span> All shows
      </Link>
      <article className="show">
        <Media src={show.image} alt={`${show.title} flyer`} ratio="4/5" sizes="(max-width: 900px) 100vw, 45vw" priority className="show__flyer" />
        <div className="show__info">
          <p className="show__date">
            {formatDate(show.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            {show.doors && ` · Doors ${show.doors}`}
          </p>
          <h1 className="show__title">{show.title}</h1>
          <p className="show__where">
            {show.venue}, {show.city}
          </p>
          <ul className="show__lineup">
            {show.lineup.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          {show.description && <p className="show__desc">{show.description}</p>}
          {isPast ? (
            <p className="show__past">This show has passed.</p>
          ) : (
            <TicketPurchase slug={show.slug} priceCents={show.priceCents} status={show.status} enabled={ticketsEnabled()} />
          )}
        </div>
      </article>
    </div>
  );
}
