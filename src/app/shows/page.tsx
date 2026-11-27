import type { Metadata } from "next";
import { SectionHead } from "@/components/SectionHead";
import { ShowList } from "@/components/ShowList";
import { gallery } from "@/content/gallery";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { pastShows, upcomingShows } from "@/lib/shows";

export const metadata: Metadata = { title: "Shows" };
export const revalidate = 3600;

export default function ShowsPage() {
  const past = pastShows();
  return (
    <div className="page">
      <h1 className="page__title">Shows</h1>
      <section className="section section--flush">
        <SectionHead title="Upcoming" />
        <ShowList shows={upcomingShows()} />
      </section>
      {past.length > 0 && (
        <section className="section">
          <SectionHead title="Past" />
          <ShowList shows={past} past />
        </section>
      )}
      <section className="section">
        <SectionHead title="From past shows" />
        <div className="masonry">
          {gallery.map((p) => (
            <Image key={p.src} src={asset(p.src)} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 700px) 50vw, 25vw" />
          ))}
        </div>
      </section>
    </div>
  );
}
