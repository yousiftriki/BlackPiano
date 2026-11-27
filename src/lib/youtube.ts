import { radioSets, type RadioSet } from "@/content/radio";

// Pulls the latest uploads from the channel's public RSS feed (no API key needed).
// Falls back to src/content/radio.ts if no channel is configured or the fetch fails.
export async function getRadioSets(): Promise<RadioSet[]> {
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!channelId) return radioSets;

  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) throw new Error(`YouTube feed ${res.status}`);
    const xml = await res.text();

    const sets = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => {
      const videoId = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? "";
      const title = decode(entry.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
      const date = entry.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1] ?? "";
      return { id: videoId, videoId, title, date };
    });
    return sets.length ? sets : radioSets;
  } catch (err) {
    console.error("Radio: falling back to local list", err);
    return radioSets;
  }
}

export function thumbnail(set: RadioSet) {
  if (set.image) return set.image;
  return set.videoId ? `https://i.ytimg.com/vi/${set.videoId}/hqdefault.jpg` : undefined;
}

function decode(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}
