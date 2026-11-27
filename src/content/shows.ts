// Upcoming + past shows. Placeholder entries — replace with real ones.
// Shows drop off "Upcoming" automatically once their date passes.

export type ShowStatus = "on-sale" | "sold-out" | "announced";

export type Show = {
  slug: string; // used in the URL: /shows/<slug>
  title: string;
  date: string; // YYYY-MM-DD
  doors?: string; // e.g. "10PM"
  venue: string;
  city: string;
  lineup: string[];
  status: ShowStatus;
  priceCents?: number; // ticket price; required for on-site checkout
  image?: string; // "/media/flyer-007.jpg"
  description?: string;
};

export const shows: Show[] = [
  {
    slug: "bp-007",
    title: "Black Piano 007",
    date: "2026-12-12",
    doors: "10PM",
    venue: "Venue TBA",
    city: "City TBA",
    lineup: ["Residents", "Special guest TBA"],
    status: "on-sale",
    priceCents: 2500,
    image: "/media/portrait-01.jpg",
    description: "Placeholder copy — a line or two about the night goes here.",
  },
  {
    slug: "bp-nye",
    title: "Black Piano New Year's Eve",
    date: "2026-12-31",
    doors: "9PM",
    venue: "Venue TBA",
    city: "City TBA",
    lineup: ["Lineup TBA"],
    status: "announced",
    priceCents: 4000,
    image: "/media/photos/4x7a8116.jpg",
  },
  {
    slug: "bp-008",
    title: "Black Piano 008",
    date: "2027-01-23",
    doors: "10PM",
    venue: "Venue TBA",
    city: "City TBA",
    lineup: ["Lineup TBA"],
    status: "announced",
    image: "/media/photos/img_3687.jpg",
  },
  {
    slug: "bp-006",
    title: "Black Piano 006",
    date: "2026-10-18",
    venue: "Venue TBA",
    city: "City TBA",
    lineup: ["Residents"],
    status: "sold-out",
    image: "/media/photos/img_8110.jpg",
  },
];
