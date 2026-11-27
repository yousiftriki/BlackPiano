import Link from "next/link";
import { Media } from "@/components/Media";
import { SectionHead } from "@/components/SectionHead";
import { ShowList } from "@/components/ShowList";
import { RadioCard } from "@/components/RadioCard";
import { ClipRail } from "@/components/ClipRail";
import { PhotoStrip } from "@/components/PhotoStrip";
import { clips } from "@/content/videos";
import { ProductCard } from "@/components/ProductCard";
import { gallery } from "@/content/gallery";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { formatDate } from "@/lib/format";
import { upcomingShows } from "@/lib/shows";
import { getRadioSets } from "@/lib/youtube";

export const revalidate = 3600;

export default async function Home() {
  const shows = upcomingShows();
  const next = shows[0];
  const sets = (await getRadioSets()).slice(0, 6);

  return (
    <>
      <section className="hero">
        {site.heroVideo ? (
          <video className="hero__bg" src={asset(site.heroVideo)} poster={asset(site.heroPoster)} autoPlay muted loop playsInline preload="auto" />
        ) : (
          <Media src={site.heroImage} alt="Black Piano" className="hero__bg" priority />
        )}
        <div className="hero__content">
          {/* The header's logo sits here at the top of the page and shrinks into the header on scroll */}
          <h1 className="hero__title" data-logo-slot>
            <span className="sr-only">Black Piano</span>
          </h1>
          {next && (
            <Link href={`/shows/${next.slug}`} className="hero__next">
              <span className="dot" aria-hidden />
              <span>Next: {next.title}</span>
              <span className="hero__next-date">
                {formatDate(next.date, { weekday: "short", month: "short", day: "numeric" })}
              </span>
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </section>

      <section className="section reveal">
        <SectionHead title="Upcoming Shows" href="/shows" cta="All shows" />
        <ShowList shows={shows.slice(0, 4)} />
      </section>

      <PhotoStrip photos={gallery.filter((_, i) => i % 2 === 0)} />

      {site.recapVideo && (
        <section className="section reveal">
          <SectionHead title="Recap" />
          <video
            className="recap"
            src={asset(site.recapVideo)}
            poster={asset(site.recapPoster)}
            controls
            playsInline
            preload="none"
          />
          <ClipRail clips={clips} />
        </section>
      )}

      <section className="section reveal">
        <SectionHead title="Radio" href="/radio" cta="All recordings" />
        <div className="rail">
          {sets.map((set) => (
            <RadioCard key={set.id} set={set} />
          ))}
        </div>
      </section>

      <section className="section reveal">
        <SectionHead title="Piano Market" href="/market" cta="Shop" />
        <div className="grid grid--products">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
