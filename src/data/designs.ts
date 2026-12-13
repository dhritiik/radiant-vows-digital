const stills = import.meta.glob<string>("../assets/designs/*.webp", { eager: true, query: "?url", import: "default" });

/** The sample invites, from the elegant-invite project. */
const SAMPLES_URL = "https://sj-zeta.vercel.app/";
/** Art and films are served by that project, so they are not duplicated here. */
export const remote = (file: string) => SAMPLES_URL + file;
const SAMPLE_GUEST = "name=Priya_Sharma&event=wedding,mayra,sangeet,reception&guests_wedding=Family&guests_mayra=Family&guests_sangeet=Family&guests_reception=Family";
export const INSTAGRAM_URL = "https://www.instagram.com/yourstruly.invites?psln=d20ydHNjMzh4YjVy&utm_source=qr";
export const EMAIL = "dhritikothari01@gmail.com";

export const MOODS = ["Palaces", "Gardens", "Classic", "Modern"] as const;
export type Mood = (typeof MOODS)[number];

/** `invite` is the sample's ?invite= name in elegant-invite, and the name of its still in assets/designs. */
const list: { invite: string; name: string; line: string; mood: Mood; tint: string }[] = [
  { invite: "royal-baraat", name: "Royal Baraat", line: "The couple drive in. Each event unrolls on a velvet scroll.", mood: "Palaces", tint: "#d8ecea" },
  { invite: "haveli-gate", name: "Haveli Gate", line: "Painted doors swing open onto a palace at sunset.", mood: "Palaces", tint: "#e6def2" },
  { invite: "rose-court", name: "Rose Court", line: "A curtain of flowers parts and events climb a vine.", mood: "Gardens", tint: "#e2ead9" },
  { invite: "eternity", name: "Eternity", line: "Two bands on deep bordeaux, with rings your guests can turn.", mood: "Modern", tint: "#eed9dc" },
  { invite: "wedding-new", name: "Royal Invites", line: "Pull the rope to light the courtyard, then unroll each scroll.", mood: "Palaces", tint: "#f7d5dd" },
  { invite: "lotus-lake", name: "Lotus Lake", line: "A lotus blooms at dawn and events flower on the water.", mood: "Gardens", tint: "#f9dde3" },
  { invite: "mor-pankh", name: "Mor Pankh", line: "Peacock feathers sweep open on a moonlit Yamuna.", mood: "Gardens", tint: "#d3e6ee" },
  { invite: "rajwada", name: "Rajwada", line: "Walk through the arches to a pink Rajasthani palace.", mood: "Palaces", tint: "#f8e0d8" },
  { invite: "wedding2", name: "Elegant", line: "A candlelit mandap, then peacocks, lotuses and soft florals.", mood: "Classic", tint: "#f3dcd9" },
  { invite: "zardozi", name: "Zardozi", line: "Everything is embroidered, from the couple to the calendar.", mood: "Classic", tint: "#f6dfd4" },
  { invite: "wedding1", name: "Saloni & Jay", line: "A sealed sage envelope opens onto a garden pavilion.", mood: "Classic", tint: "#dfe6da" },
  { invite: "anni", name: "Anniversary", line: "Black and gold, with champagne for the milestone years.", mood: "Modern", tint: "#e9e0cd" },
];

/** The oldest four have no separate opening film. */
const NO_FILM = ["wedding-new", "wedding1", "wedding2", "anni"];

export const designs = list.map((d) => ({
  ...d,
  url: `${SAMPLES_URL}?invite=${d.invite}&${SAMPLE_GUEST}`,
  still: stills[`../assets/designs/${d.invite}.webp`],
  film: NO_FILM.includes(d.invite) ? undefined : remote(`${d.invite}-intro-m.mp4`),
}));
export type Design = (typeof designs)[number];
