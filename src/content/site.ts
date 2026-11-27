// Site-wide settings. Fill in the blanks as accounts/assets come in.
export const site = {
  name: "Black Piano",
  tagline: "Shows, radio and the Piano Market.",
  currency: "usd",
  email: "", // e.g. "hello@blackpiano.com"
  socials: {
    instagram: "", // full URLs
    youtube: "",
    soundcloud: "",
  },
  // Drop files in /public/media and reference them as "/media/filename.ext"
  heroImage: "/media/photos/0000phx022768-r1-e011.jpg", // shown if there is no video
  heroVideo: "/media/video/hero.mp4", // muted loop, .mp4 — takes priority over heroImage
  heroPoster: "/media/video/hero-poster.jpg", // frame shown while the video loads
  // Full recap with sound, shown on the home page
  recapVideo: "/media/video/recap.mp4",
  recapPoster: "/media/video/recap-poster.jpg",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/shows", label: "Shows" },
  { href: "/radio", label: "Radio" },
  { href: "/market", label: "Market" },
] as const;
