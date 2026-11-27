import Image from "next/image";
import type { Photo } from "@/content/gallery";
import { asset } from "@/lib/asset";

// Edge-to-edge strip of event photos that drifts sideways like the logo's
// LED ticker. Pauses on hover; static (swipeable) with reduced motion.
export function PhotoStrip({ photos }: { photos: Photo[] }) {
  if (!photos.length) return null;
  const loop = [...photos, ...photos]; // duplicated so the scroll wraps seamlessly

  return (
    <section className="strip reveal" aria-label="Photos from past shows">
      <div className="strip__track" style={{ "--n": photos.length } as React.CSSProperties}>
        {loop.map((p, i) => (
          <Image
            key={i}
            src={asset(p.src)}
            alt={i < photos.length ? p.alt : ""}
            aria-hidden={i >= photos.length || undefined}
            width={p.width}
            height={p.height}
            sizes="(max-width: 700px) 50vw, 25vw"
            className="strip__img"
          />
        ))}
      </div>
    </section>
  );
}
