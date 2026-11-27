"use client";

import { useEffect, useState } from "react";
import { BASE_PATH } from "@/lib/asset";
import type { RadioSet } from "@/content/radio";

type Props = { sets: RadioSet[] };

// Lightweight player: shows the thumbnail until someone presses play,
// then swaps in the YouTube embed. Selecting another set swaps the video.
export function RadioPlayer({ sets }: Props) {
  const playable = sets.filter((s) => s.videoId);
  const [current, setCurrent] = useState(playable[0]);
  const [playing, setPlaying] = useState(false);

  // Deep link from a Radio card: /radio?v=<videoId> opens that set and plays it.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("v");
    const match = id && playable.find((s) => s.videoId === id);
    if (match) {
      setCurrent(match);
      setPlaying(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!current) {
    return (
      <div className="player player--empty">
        <p>Recordings land here once the YouTube channel is connected.</p>
      </div>
    );
  }

  return (
    <div className="player-wrap">
      <div className="player">
        {playing ? (
          <iframe
            key={current.videoId}
            src={`https://www.youtube-nocookie.com/embed/${current.videoId}?autoplay=1&rel=0`}
            title={current.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button className="player__poster" onClick={() => setPlaying(true)} aria-label={`Play ${current.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${current.videoId}/maxresdefault.jpg`} alt="" />
            <span className="play play--lg" aria-hidden />
          </button>
        )}
      </div>
      <p className="player__now">
        <span className="dot" aria-hidden /> {current.title}
      </p>

      {playable.length > 1 && (
        <ul className="player__list">
          {playable.map((set) => (
            <li key={set.id}>
              <button
                className="player__item"
                aria-current={set.videoId === current.videoId}
                onClick={() => {
                  setCurrent(set);
                  setPlaying(true);
                  window.history.replaceState(null, "", `${BASE_PATH}/radio/?v=${set.videoId}`);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {set.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
