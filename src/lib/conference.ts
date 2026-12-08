// =============================================
// PHC Conference 2027 — single source for the live conference.
//
// Everything that is not yet confirmed is an empty value here, and the page
// hides it. Never put "TBC" or placeholder text in this file: fill a value
// only once it is confirmed.
// =============================================

import type { Speaker } from "@/types";

export const CONFERENCE_NAME = "PHC Conference 2027";
export const CONFERENCE_THEME = "Prevent the preventable, reverse the reversible";

export const VENUE = {
  name: "Warwick Hall",
  town: "Warwick",
  /** Full postal address, one line per entry. Confirmed by David, 26 Nov 2026. */
  addressLines: ["Warwick Hall", "Warwick School", "Myton Road", "Warwick", "CV34 6PP"],
  postcode: "CV34 6PP",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Warwick+Hall,+Warwick+School,+Myton+Road,+Warwick+CV34+6PP",
  /** Keyless Google Maps embed, shown as the map thumbnail beside the venue photo. */
  mapEmbedUrl: "https://maps.google.com/maps?q=Warwick+Hall,+Warwick+School,+Myton+Road,+Warwick+CV34+6PP&z=15&output=embed",
} as const;

/**
 * Photo of the venue, shown in the intro section of the homepage.
 * Fill `credit` once the photographer or source is confirmed; the caption
 * shows only the venue name while it is empty.
 */
export const VENUE_IMAGE: { src: string; alt: string; width: number; height: number; credit: string } = {
  src: "/images/venue/warwick-hall-exterior.webp",
  alt: "Warwick Hall at dusk: a curved, glass-fronted building with tall brick columns, lit from inside, with a crowd gathered on the forecourt",
  width: 2000,
  height: 1093,
  credit: "",
};

export const DATES_LABEL = "Saturday 10 and Sunday 11 April 2027";

export const DAYS = [
  {
    id: "saturday",
    label: "Saturday 10 April",
    start: "9:30",
    end: "17:00",
    // ISO times for the calendar file (BST, UTC+1)
    startIso: "2027-04-10T09:30:00+01:00",
    endIso: "2027-04-10T17:00:00+01:00",
  },
  {
    id: "sunday",
    label: "Sunday 11 April",
    start: "9:30",
    end: "16:00",
    startIso: "2027-04-11T09:30:00+01:00",
    endIso: "2027-04-11T16:00:00+01:00",
  },
] as const;

export const DINNER: { label: string; time: string; venue: string; price: string } = {
  label: "Saturday 10 April 2027",
  time: "19:00",
  /** Confirmed by Steve, 19 Oct 2026: same venue as the conference. */
  venue: "Warwick Hall, Warwick",
  /** Steve's "ticket prices" email of 1 Nov 2026 (19:24). Booked separately. Empty = hidden. */
  price: "£79",
};

// ---------------------------------------------
// Where to stay
// ---------------------------------------------

/**
 * Delegate hotel rate. The "Where to stay" card stays hidden while bookingUrl is empty.
 *
 * Delegates book and pay the hotel directly. Keep it that way: Steve's VAT email of
 * 29 Oct 2026 relies on "no accommodation is sold as part of the ticket", so never
 * add rooms to the ticket basket.
 *
 * Source: Ben Pilling (Atlas Hotels), forwarded by Steve Bennett, "Bookings", 5 Nov 2026.
 * The rate shows as "Conference And Meetings" and only through this link (corpNum is
 * PHC's rate code). The link from the email was wrapped in an Outlook safelink; this is
 * the unwrapped IHG address. /hotel on this site redirects here (netlify.toml).
 */
export const ACCOMMODATION: {
  name: string;
  rateName: string;
  bookingUrl: string;
  shortPath: string;
  features: string[];
} = {
  name: "Holiday Inn Express Warwick",
  rateName: "Conference And Meetings",
  bookingUrl:
    "https://www.ihg.com/redirect?path=hd&brandCode=EX&localeCode=en&regionCode=925&hotelCode=WARUK&_PMID=99502056&corpNum=100276187&cn=no&adjustMonth=false&showApp=true&monthIndex=00",
  shortPath: "/hotel",
  features: [
    "Breakfast included for each guest",
    "On-site car park, £5.50 for hotel guests",
    "Restaurant and bar",
    "8 minutes’ drive from Warwick Hall",
  ],
};

// ---------------------------------------------
// Tickets
// ---------------------------------------------

/** Sales have launched; render booking controls in the static export. */
export const TICKETS_HAVE_LAUNCHED = true;

/**
 * The moment the site switches from "coming soon" to "on sale".
 * Checked in the visitor's browser, so the static site flips without a redeploy.
 * 00:00 GMT on 11 November 2026 (the UK is on GMT in November).
 */
export const TICKETS_ON_SALE_AT: string = "2026-11-11T00:00:00Z";

/**
 * The booking page. Leave empty until the booking system is ready.
 * If it is still empty after TICKETS_ON_SALE_AT, the buttons read
 * "Booking opens shortly" instead of linking anywhere.
 *
 * Ticket Tailor event published by Sarah James, 10 Nov 2026 ("Integrating
 * TicketTailor with PHC Conference website"). One event holds the in-person,
 * online, dinner and Caldesi cooking class tickets, so DINNER_BOOKING_URL and
 * COOKING_CLASS_BOOKING_URL stay empty and fall back here.
 */
export const BOOKING_URL: string = "https://buytickets.at/preventivehealthcollaboration/2499881";

/** Dinner booking, if it differs from the main booking page. Falls back to BOOKING_URL. */
export const DINNER_BOOKING_URL: string = "";

/**
 * Caldesi cooking class booking, if it differs from the main booking page. Falls back to BOOKING_URL.
 * Class tickets (£29, limited to 25) added to the Ticket Tailor event by Sarah James, 25 Nov 2026.
 */
export const COOKING_CLASS_BOOKING_URL: string = "";

export type TicketOption = {
  format: "In person" | "Online";
  length: string;
  earlyBird: string;
  earlyBirdMembers: string;
  standard: string;
  standardMembers: string;
};

/**
 * Ticket prices. The price table stays hidden while this list is empty.
 * Leave empty until the trustees confirm prices.
 */
// From Steve's revised price table, "ticket prices" email of 1 Nov 2026 (19:24),
// after Giles's review. This replaces the 30 Oct table and the 20% off, capped at
// £15 rule: PHC is not pursuing Gift Aid on membership for 2027, so the cap has gone.
export const TICKET_OPTIONS: TicketOption[] = [
  { format: "In person", length: "2 days", earlyBird: "£129", earlyBirdMembers: "£99", standard: "£169", standardMembers: "£139" },
  { format: "In person", length: "1 day", earlyBird: "£79", earlyBirdMembers: "£59", standard: "£99", standardMembers: "£79" },
  { format: "Online", length: "2 days", earlyBird: "£79", earlyBirdMembers: "£59", standard: "£89", standardMembers: "£69" },
  { format: "Online", length: "1 day", earlyBird: "£39", earlyBirdMembers: "£29", standard: "£49", standardMembers: "£39" },
];

export const EARLY_BIRD_UNTIL = "31 January 2027";

export const TICKET_NOTES: { title: string; text: string; highlight?: boolean }[] = [
  {
    title: "Save up to £30",
    text: "with the members' price on every ticket, for Members, Ambassadors, Associates and course participants",
    highlight: true,
  },
  { title: "Early bird", text: `until ${EARLY_BIRD_UNTIL}` },
  { title: "Recordings", text: "30 days access included with every ticket" },
];

// ---------------------------------------------
// Programme (by prevention area, no speaker names)
// ---------------------------------------------

export type AreaKey = "keynote" | "metabolic" | "heart" | "brain" | "cancer" | "asks";

export const AREA_STYLES: Record<AreaKey, { bar: string; dot: string }> = {
  keynote: { bar: "border-l-phc-navy", dot: "bg-phc-navy" },
  metabolic: { bar: "border-l-area-metabolic", dot: "bg-area-metabolic" },
  heart: { bar: "border-l-area-heart", dot: "bg-area-heart" },
  brain: { bar: "border-l-area-brain", dot: "bg-area-brain" },
  cancer: { bar: "border-l-area-cancer", dot: "bg-area-cancer" },
  asks: { bar: "border-l-phc-navy", dot: "bg-phc-navy" },
};

/**
 * Sessions per day. Empty until Steve confirms the programme: the programme
 * section and its nav links stay hidden while every day is empty.
 */
export const PROGRAMME: Record<
  (typeof DAYS)[number]["id"],
  { title: string; area: AreaKey; description?: string }[]
> = {
  saturday: [],
  sunday: [],
};

export const HAS_PROGRAMME = Object.values(PROGRAMME).some((sessions) => sessions.length > 0);

// ---------------------------------------------
// Speakers
// ---------------------------------------------

/**
 * Confirmed 2027 speakers only. The speakers section stays hidden while this
 * list is empty. Add a speaker once they have confirmed and approved their bio;
 * photos go in /public/images/speaker-photos/.
 */
// Confirmed by Steve Bennett, 18–19 Oct 2026: Ben Bikman, Richard Johnson,
// Adrian Soto-Mota, David Unwin, Steve Bennett and David Jehring, with more to be
// announced. Wafaa Abdel-Hadi, Glen Jeffery and Christopher Palmer added 29 Oct
// 2026 (David), with bios and photos from the speaker research pack of that date.
// Isabella Cooper removed 30 Oct 2026 (David): not yet confirmed.
// David Cavan agreed to speak, 31 Oct 2026 (David). Bio, title and photo as he
// supplied them, via Steve Bennett, 3 Nov 2026.
// Steve Bennett removed from the speaker list, 31 Oct 2026 (David).
// Christopher Palmer removed 12 Nov 2026 (David): he has withdrawn.
// Patrick Holford added 26 Nov 2026 (David), with bio and photo from the 2025
// conference site (PHCConference repo). Photo replaced 8 Dec 2026 with his
// supplied portrait; provenance is in specs/speakers/patrick-holford.md.
// Robert Lustig, James Goolnik and Moira Newiss added 7 Dec 2026 (David),
// confirmed in Steve and Shauna's "New sign ups" email. Sources are recorded
// in specs/speakers/2027-december-additions.md.
// Paul Reynolds added 8 Dec 2026 (David), following Shauna's "New sign ups"
// follow-up, using his previous conference biography and photo.
export const speakers2027: Speaker[] = [
  {
    id: 8,
    name: "Dr Wafaa Abdel-Hadi",
    slug: "wafaa-abdel-hadi",
    title: "Clinical Oncologist & Functional Medicine Doctor",
    description:
      "Founder, AWARE Clinic and co-host of The Perflow Podcast. A physician scientist who applies metabolic therapy and lifestyle medicine to restore the body\u2019s innate healing and prevent non-communicable diseases, including cancer.",
    initials: "WA",
    photo: "wafaa-abdel-hadi.jpg",
  },
  {
    id: 1,
    name: "Professor Ben Bikman",
    slug: "ben-bikman",
    title: "Professor of Cell Biology and Physiology, Brigham Young University",
    description:
      "Studies insulin, insulin resistance and ketones, and their role in obesity and chronic disease. Author of Why We Get Sick.",
    initials: "BB",
    photo: "ben-bikman.jpg",
  },
  {
    id: 12,
    name: "Dr David Cavan",
    slug: "david-cavan",
    title: "Consultant Physician and Endocrinologist",
    description:
      "Dr David Cavan is a consultant endocrinologist who specialises in lifestyle as well as medical management of diabetes. He has international experience of developing lifestyle programmes and has written several books including ‘How to Reverse Type 2 diabetes and Prediabetes’ and ‘A guide to weight loss injections’.",
    initials: "DC",
    photo: "david-cavan.jpg",
  },
  {
    id: 15,
    name: "Dr James Goolnik BDS, MSc",
    slug: "james-goolnik",
    title: "Dentist, Founder of Optimal Dental Health and PHC Patron",
    description:
      "Dentist and educator who founded Optimal Dental Health. A former President of the British Academy of Cosmetic Dentistry, he lectures internationally on the mouth-body connection.",
    initials: "JG",
    photo: "james-goolnik.jpg",
  },
  {
    id: 13,
    name: "Patrick Holford",
    slug: "patrick-holford",
    title: "Nutrition and mental health expert",
    description:
      "Founder of the Food for the Brain Foundation and the Institute for Optimum Nutrition, and author of 48 books including The Optimum Nutrition Bible and Upgrade Your Brain.",
    initials: "PH",
    photo: "patrick-holford-2026.webp",
  },
  {
    id: 10,
    name: "Professor Glen Jeffery",
    slug: "glen-jeffery",
    title: "Professor of Neuroscience, UCL",
    description:
      "Researches vision, ageing and how light affects cellular energy production at UCL’s Institute of Ophthalmology, including the effects of red and near-infrared light on mitochondria.",
    initials: "GJ",
    photo: "glen-jeffery.jpg",
  },
  {
    id: 2,
    name: "Professor Richard J. Johnson",
    slug: "richard-johnson",
    title: "Professor of Medicine, University of Colorado Anschutz Medical Campus",
    description:
      "Kidney specialist whose research on fructose and uric acid led to the survival switch theory. Author of Nature Wants Us to Be Fat.",
    initials: "RJ",
    photo: "richard-johnson.jpg",
    links: {
      university: "https://som.cuanschutz.edu/Profiles/Faculty/Profile/9426",
    },
  },
  {
    id: 14,
    name: "Professor Robert Lustig",
    slug: "robert-lustig",
    title: "Emeritus Professor of Paediatrics, University of California, San Francisco",
    description:
      "Paediatric endocrinologist whose research explores sugar, obesity, diabetes and metabolic health. Author of Fat Chance, The Hacking of the American Mind and Metabolical.",
    initials: "RL",
    photo: "robert-lustig.jpg",
  },
  {
    id: 16,
    name: "Moira Newiss",
    slug: "moira-newiss",
    title: "Nutritional Therapist, Health Coach and PHC Scientific Advisory Committee Member",
    description:
      "Former NHS manager specialising in ketogenic diets for mental health, with a particular interest in brain energy and mitochondria. A PHC Ambassador and organiser of the Scottish conference since its inception, she joined our Scientific Advisory Committee in 2025.",
    initials: "MN",
    photo: "moira-newiss.jpg",
  },
  {
    id: 17,
    name: "Dr Paul Reynolds",
    slug: "paul-reynolds",
    title: "Professor of Cell Biology and Physiology, Brigham Young University",
    description:
      "Researches developmental and molecular biology, with a particular focus on pulmonary medicine. He holds a PhD in Developmental and Molecular Biology from the University of Cincinnati.",
    initials: "PR",
    photo: "paul-reynolds.jpg",
  },
  {
    id: 3,
    name: "Dr Adrian Soto-Mota",
    slug: "adrian-soto-mota",
    title: "Physician scientist, Salvador Zubirán National Institute of Medical Sciences and Nutrition, Mexico City",
    description:
      "Leads the Metabolic Diseases Research Unit. His Lipid Energy Model explains why some lean people see large rises in LDL cholesterol on low carbohydrate diets.",
    initials: "AS",
    photo: "adrian-soto-mota.jpg",
  },
  {
    id: 4,
    name: "Dr David Unwin FRCGP",
    slug: "david-unwin",
    title: "NHS GP and Chair of our Scientific Advisory Committee",
    description:
      "Founding member of PHC whose work at Norwood Surgery in Southport has helped many patients put type 2 diabetes into remission.",
    initials: "DU",
    photo: "david-unwin.png",
  },
  {
    id: 6,
    name: "Dr David Jehring",
    slug: "david-jehring",
    title: "Chair of Trustees, Preventive Health Collaboration",
    description:
      "Former NHS family doctor and chief executive of Black Pear Software, putting joined-up health records in the hands of patients and clinicians.",
    initials: "DJ",
    photo: "david-jehring.png",
  },
];

// ---------------------------------------------
// Family weekend (David's proposal, 30 Sep 2026)
// ---------------------------------------------

/**
 * Hosts of the cookery masterclasses in the family weekend section. They are
 * not conference speakers, so they are kept out of speakers2027 (David, 30 Oct 2026).
 * Portraits from caldesi.com/about: frame removed, background and shoulders
 * extended with AI image generation; the original photo inside the frame is unchanged.
 */
export const COOKERY_HOSTS: { name: string; title: string; description: string; photo: string }[] = [
  {
    name: "Giancarlo Caldesi",
    title: "Chef, restaurateur and cookery teacher",
    description:
      "Tuscan-born chef who runs restaurants and a cookery school with Katie. Putting his type 2 diabetes into remission helped inspire their books on lower-carbohydrate eating.",
    photo: "/images/speaker-photos/giancarlo-caldesi.jpg",
  },
  {
    name: "Katie Caldesi",
    title: "Cookbook author, cookery teacher and recipe developer",
    description:
      "Founded La Cucina Caldesi cookery school with Giancarlo. Her writing and teaching explore Italian food, food history and practical lower-carbohydrate cooking.",
    photo: "/images/speaker-photos/katie-caldesi.jpg",
  },
];

/**
 * Photos of Warwick Castle and the town for the family weekend section.
 * Only add images we have the right to use (record the licence and credit).
 * The photo strip stays hidden while this list is empty.
 */
// All three are under the Unsplash License (free to use, credit appreciated).
export const WARWICK_IMAGES: { src: string; alt: string; credit: string; creditUrl?: string }[] = [
  {
    src: "/images/warwick/warwick-castle-river.jpg",
    alt: "Warwick Castle above the River Avon, reflected in the water on a sunny day",
    credit: "Tom Podmore on Unsplash",
    creditUrl: "https://unsplash.com/photos/7y26n59RJIw",
  },
  {
    src: "/images/warwick/warwick-castle-towers.jpg",
    alt: "The towers and battlements of Warwick Castle under a blue sky",
    credit: "A Perry on Unsplash",
    creditUrl: "https://unsplash.com/photos/umvsom3rVBo",
  },
  {
    src: "/images/warwick/warwick-castle-grounds.jpg",
    alt: "Visitors walking across the lawns inside the walls of Warwick Castle",
    credit: "Neven Myst on Unsplash",
    creditUrl: "https://unsplash.com/photos/w2gAlgEpzdI",
  },
];
