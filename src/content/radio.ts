// Fallback list for the Radio page, used until YOUTUBE_CHANNEL_ID is set
// (then the channel's latest uploads are pulled in automatically).
// videoId is the part after "watch?v=" in a YouTube link.

export type RadioSet = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  videoId?: string;
  image?: string; // optional override; otherwise the YouTube thumbnail is used
};

export const radioSets: RadioSet[] = [
  { id: "r-006", title: "Black Piano Radio 006", date: "2026-10-18", image: "/media/photos/4x7a5968.jpg" },
  { id: "r-005", title: "Black Piano Radio 005", date: "2026-09-20", image: "/media/photos/img_4403.jpg" },
  { id: "r-004", title: "Black Piano Radio 004", date: "2026-08-16", image: "/media/photos/4x7a8105.jpg" },
  { id: "r-003", title: "Black Piano Radio 003", date: "2026-07-12", image: "/media/photos/img_4400.jpg" },
  { id: "r-002", title: "Black Piano Radio 002", date: "2026-06-14", image: "/media/photos/4x7a0978.jpg" },
  { id: "r-001", title: "Black Piano Radio 001", date: "2026-05-10", image: "/media/photos/img_4110.jpg" },
];
