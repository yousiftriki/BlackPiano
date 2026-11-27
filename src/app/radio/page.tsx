import type { Metadata } from "next";
import { ClipRail } from "@/components/ClipRail";
import { RadioCard } from "@/components/RadioCard";
import { clips } from "@/content/videos";
import { RadioPlayer } from "@/components/RadioPlayer";
import { SectionHead } from "@/components/SectionHead";
import { getRadioSets } from "@/lib/youtube";

export const metadata: Metadata = { title: "Radio" };

export default async function RadioPage() {
  const sets = await getRadioSets();
  const hasVideos = sets.some((s) => s.videoId);

  return (
    <div className="page">
      <h1 className="page__title">Radio</h1>
      {hasVideos && <RadioPlayer sets={sets} />}
      <section className={hasVideos ? "section" : "section section--flush"}>
        <SectionHead title="Clips" />
        <ClipRail clips={clips} />
      </section>
      {!hasVideos && (
        <section className="section">
          <SectionHead title="Archive" />
          <div className="grid grid--radio">
            {sets.map((set) => (
              <RadioCard key={set.id} set={set} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
