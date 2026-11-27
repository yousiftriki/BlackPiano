import type { Clip } from "@/content/videos";
import { asset } from "@/lib/asset";

// Swipeable row of clips; each plays inline with sound when tapped.
export function ClipRail({ clips }: { clips: Clip[] }) {
  return (
    <div className="clips">
      {clips.map((c) => (
        <video
          key={c.src}
          className="clips__item"
          src={asset(c.src)}
          poster={asset(c.poster)}
          style={{ aspectRatio: `${c.width} / ${c.height}` }}
          controls
          playsInline
          preload="none"
        />
      ))}
    </div>
  );
}
