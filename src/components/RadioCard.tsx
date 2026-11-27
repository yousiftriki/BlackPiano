import Link from "next/link";
import type { RadioSet } from "@/content/radio";
import { formatDate } from "@/lib/format";
import { thumbnail } from "@/lib/youtube";
import { Media } from "./Media";

export function RadioCard({ set }: { set: RadioSet }) {
  const href = set.videoId ? `/radio?v=${set.videoId}` : "/radio";
  return (
    <Link href={href} className="card">
      <div className="card__media">
        <Media src={thumbnail(set)} alt={set.title} ratio="16/9" sizes="(max-width: 700px) 80vw, 33vw" />
        <span className="play" aria-hidden />
      </div>
      <span className="card__title">{set.title}</span>
      {set.date && <span className="card__meta">{formatDate(set.date, { month: "short", day: "numeric", year: "numeric" })}</span>}
    </Link>
  );
}
