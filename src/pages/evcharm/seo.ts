/**
 * Single source of truth for EV Charm's search/social metadata.
 *
 * Used in two places, so they can never drift apart:
 *  1. At runtime by <SEO> (react-helmet-async) on the EV Charm pages.
 *  2. At build time by the `evcharmStaticHead` plugin in vite.config.ts, which writes
 *     dist/evcharm.html, dist/evcharm-blogs.html, etc. with these tags baked into the raw
 *     HTML. Link-preview crawlers (WhatsApp, Facebook, Instagram, LinkedIn, Slack) never
 *     run JS, so without those files they'd show Mazout/Zooty's site-wide preview.
 *     Caddy's try_files already serves `{path}.html`, so /evcharm picks the file up.
 *
 * Keep this module free of asset/CSS imports — vite.config.ts imports it under Node.
 */

export const EVC_SITE = "https://mazoutelectric.com";
export const EVC_NAME = "EV Charm";
export const EVC_PHONE = "+918920114132";
export const EVC_EMAIL = "info@mazoutelectric.com";
export const EVC_INSTAGRAM = "https://www.instagram.com/ev_charm/";
export const EVC_OG_IMAGE = `${EVC_SITE}/evcharm-og.png`;
export const EVC_LOGO = `${EVC_SITE}/evcharm-logo.png`;

/** Short brand line used in schema.org `description`s. */
export const EVC_BRAND_DESCRIPTION =
  "EV Charm offers EV aftermarket solutions in buy and sell, repair and servicing and trainings.";

export interface EvcPageMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  /** Shorter Open Graph title/description for link previews; default to title/description. */
  ogTitle?: string;
  ogDescription?: string;
  /** Text for the crawler-only fallback rendered inside #root before React mounts. */
  fallback: { h1: string; paragraphs: string[]; links: { href: string; label: string }[] };
}

export const EVC_HOME: EvcPageMeta = {
  path: "/evcharm",
  title: "EV Charm by Mazout Electric | EV repair, refurbish, service and spares",
  description:
    "EV Charm by Mazout Electric — Fix your electric scooter, sell it at a fair price, or buy a refurbished one with a warranty just like a new vehicle. Let's celebrate EV ownership – we're here to remove all hurdles.",
  keywords: [
    "EV Charm",
    "EV repair Delhi",
    "electric scooter repair",
    "electric scooter repair Shahdara",
    "EV service centre Delhi",
    "e-scooter service near me",
    "EV battery repair",
    "EV battery pack refurbish",
    "EV motor controller repair",
    "EV spare parts Delhi",
    "refurbished electric scooter",
    "second hand electric scooter Delhi",
    "sell electric scooter",
    "EV technician training",
    "Mazout Electric",
  ].join(", "),
  fallback: {
    h1: "EV Charm — EV repair, refurbish, service and spares in Shahdara, Delhi",
    paragraphs: [
      "Fix your electric scooter, sell it at a fair price, or buy a refurbished one with a warranty just like a new vehicle. Let's celebrate EV ownership – we're here to remove all hurdles.",
      EVC_BRAND_DESCRIPTION,
      "We repair batteries that won't charge, dropped range, scooters that won't start, motor noise and jerks, controller and wiring faults, chargers, brakes, tyres and lights — and stock EV spares.",
      "Visit us at C-401, 4th floor, GGSIPU East Campus, Shahdara, Delhi 110032. Open every day, 10 am – 7 pm. Call or WhatsApp +91 8920114132.",
    ],
    links: [
      { href: "https://wa.me/918920114132", label: "WhatsApp EV Charm" },
      { href: "tel:+918920114132", label: "Call +91 8920114132" },
      { href: EVC_INSTAGRAM, label: "EV Charm on Instagram" },
      { href: "/evcharm-blogs", label: "EV Charm blogs" },
    ],
  },
};

export const EVC_BLOGS: EvcPageMeta = {
  path: "/evcharm-blogs",
  title: "Blogs – EV Charm by Mazout Electric | EV care, repair and buying guides",
  description:
    "Simple, practical reads from EV Charm, Shahdara, Delhi on caring for, repairing, buying and selling electric scooters.",
  keywords:
    "EV Charm blog, electric scooter maintenance tips, EV battery care, buy used electric scooter, sell electric scooter, EV repair guide",
  fallback: {
    h1: "EV Charm blogs",
    paragraphs: [
      "Simple, practical reads on caring for, repairing, buying and selling electric scooters, from the EV Charm workshop in Shahdara, Delhi.",
    ],
    links: [
      { href: "/evcharm", label: "EV Charm — EV repair, refurbish, service and spares" },
      { href: "https://wa.me/918920114132", label: "Ask EV Charm on WhatsApp" },
    ],
  },
};

export const EVC_TRAINING: EvcPageMeta = {
  path: "/evcharm-delhi-electric-vehicle-training",
  title: "EV Repairing Course in Delhi | 6-Week Electric Scooter Technician Training | EV Charm",
  description:
    "Hands-on EV repairing course in East Delhi. 6 weeks, 70% practical: controller, charger, BLDC motor and battery repair. Fee ₹25,000. Free demo class. Placement assistance.",
  ogTitle: "EV Repairing Technician Course in Delhi | EV Charm",
  ogDescription:
    "6-week practical course on electric scooter and e-bike repair in Shahdara, East Delhi. Book a free demo class.",
  keywords: [
    "EV repairing course Delhi",
    "EV mechanic course East Delhi",
    "electric scooter repairing course",
    "e-bike repairing course Delhi",
    "EV technician training",
    "electric vehicle training Delhi",
    "BLDC motor repair course",
    "EV controller repair training",
    "EV battery repair course",
    "EV Charm training",
  ].join(", "),
  fallback: {
    h1: "EV repairing course in Delhi — e-scooter technician training",
    paragraphs: [
      "E-Two Wheeler Repairing Technician Course: 6 weeks, classes 11 AM – 1 PM, 70% practical and 30% theory. Offer fee ₹25,000 per person, flexible payment options. Course completion certificate and placement assistance.",
      "Three modules: basic electrical and wiring (48V system, multimeter, switches, DC-DC converter); controller and charger repair (MOSFET testing, charging faults, PCB sections); BLDC hub motor and complete fault finding.",
      "Training centre: C-401, 4th Floor, GGSIPU East Campus, Vishwas Nagar Extension, Shahdara, Delhi 110032. Open every day, 10 AM to 7 PM. Book a free demo class on WhatsApp at +91 8920114132.",
    ],
    links: [
      {
        href: "https://wa.me/918920114132?text=Hi%20EV%20Charm%2C%20I%20want%20to%20book%20a%20free%20demo%20class%20for%20the%20EV%20repairing%20course",
        label: "Book a free demo class on WhatsApp",
      },
      { href: "tel:+918920114132", label: "Call +91 8920114132" },
      { href: "/evcharm", label: "EV Charm — EV repair, refurbish, service and spares" },
    ],
  },
};

/** Q&A for the training page's FAQPage schema (the visible FAQ is in EvCharmTraining.tsx). */
export const EVC_TRAINING_FAQ: [string, string][] = [
  ["What is the fee for the EV repairing course in Delhi?", "The current offer fee is ₹25,000 per person for the full 6-week course. Payment options are flexible."],
  ["How long is the EV repairing technician course?", "6 weeks, with classes from 11 AM to 1 PM. 70% of the time is hands-on practical work and 30% is theory."],
  ["Do I need prior experience in electric vehicles?", "No. The course starts from the basics of the 48V electrical system and multimeter use, then moves to controller, charger, motor and battery repair."],
  ["Will I get a certificate?", "Yes. You get an EV Charm course completion certificate after passing the final practical assessment."],
  ["Is placement provided after the course?", "We offer placement assistance: we help you prepare and connect you with EV workshops, dealers and fleet operators. We do not promise a guaranteed job."],
  ["Can I attend a demo class before joining?", "Yes. Book a free demo class on WhatsApp at +91 8920114132."],
  ["Where is the EV Charm training centre?", "C-401, 4th Floor, GGSIPU East Campus, Vishwas Nagar Extension, Shahdara, Delhi 110032. Open every day, 10 AM to 7 PM."],
  ["Can I start my own EV repair workshop after this course?", "Yes. The course covers complete fault finding on electric two-wheelers, which is the core skill for running your own EV repair workshop."],
];

const ORG_ID = `${EVC_SITE}/evcharm#organization`;
const BUSINESS_ID = `${EVC_SITE}/evcharm#business`;

/** EV Charm as a brand — Instagram is its only social profile. */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: EVC_NAME,
  alternateName: "EV Charm by Mazout Electric",
  url: `${EVC_SITE}/evcharm`,
  logo: EVC_LOGO,
  image: EVC_OG_IMAGE,
  description: EVC_BRAND_DESCRIPTION,
  email: EVC_EMAIL,
  telephone: EVC_PHONE,
  sameAs: [EVC_INSTAGRAM],
  parentOrganization: { "@type": "Organization", name: "Mazout Electric", url: EVC_SITE },
};

const service = (name: string, description: string) => ({
  "@type": "Offer",
  itemOffered: { "@type": "Service", name, description, provider: { "@id": BUSINESS_ID } },
});

/** The workshop itself — what Google Maps / local results key off. */
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": BUSINESS_ID,
  name: EVC_NAME,
  description: `${EVC_BRAND_DESCRIPTION} EV repair, refurbish, service and spares for electric scooters in Shahdara, Delhi.`,
  url: `${EVC_SITE}/evcharm`,
  logo: EVC_LOGO,
  image: [EVC_OG_IMAGE, EVC_LOGO],
  telephone: EVC_PHONE,
  email: EVC_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-401, 4th floor, GGSIPU East Campus",
    addressLocality: "Shahdara",
    addressRegion: "Delhi",
    postalCode: "110032",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Delhi" },
    { "@type": "AdministrativeArea", name: "Delhi NCR" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "19:00",
  },
  hasMap: "https://maps.app.goo.gl/Hwpee34wUja9KEe76",
  knowsAbout: [
    "Electric scooter repair",
    "EV battery pack repair and refurbishment",
    "EV motor and controller repair",
    "Refurbished electric scooters",
    "EV technician training",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "EV Charm services",
    itemListElement: [
      service("EV repair and servicing", "Repair and servicing for electric scooters: batteries, motors, controllers, wiring, chargers, brakes, tyres and lights."),
      service("EV spares", "Spare parts for electric scooters."),
      service("Buy a refurbished electric scooter", "Refurbished electric scooters with a warranty just like a new vehicle."),
      service("Sell your electric scooter", "Sell your electric scooter at a fair price."),
      service("EV technician training", "Hands-on training in EV repair and servicing."),
    ],
  },
  parentOrganization: { "@id": ORG_ID },
  sameAs: [EVC_INSTAGRAM],
};

const webPage = (m: EvcPageMeta) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${EVC_SITE}${m.path}#webpage`,
  url: `${EVC_SITE}${m.path}`,
  name: m.title,
  description: m.description,
  inLanguage: "en-IN",
  primaryImageOfPage: EVC_OG_IMAGE,
  about: { "@id": BUSINESS_ID },
  publisher: { "@id": ORG_ID },
});

const TRAINING_URL = `${EVC_SITE}${EVC_TRAINING.path}`;

const course = {
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": `${TRAINING_URL}#course`,
  name: "E-Two Wheeler Repairing Technician Course",
  description:
    "6-week practical course on repairing electric scooters and e-bikes: 48V electrical system and wiring, controller and MOSFET repair, charger repair, BLDC hub motor and Hall sensor testing, battery diagnosis and complete fault finding. 70% practical, 30% theory.",
  provider: { "@id": ORG_ID },
  inLanguage: ["hi", "en"],
  educationalCredentialAwarded: "Course Completion Certificate",
  teaches: [
    "Battery balancing",
    "Motor dismantling",
    "Oscilloscope use",
    "EV wiring",
    "48V electrical system",
    "Multimeter testing",
    "Controller repair",
    "MOSFET testing",
    "EV charger repair",
    "BLDC hub motor repair",
    "Hall sensor testing",
    "EV battery diagnosis",
    "EV fault finding",
  ],
  timeRequired: "P6W",
  offers: {
    "@type": "Offer",
    category: "Paid",
    price: "25000",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    url: TRAINING_URL,
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Onsite",
    courseSchedule: { "@type": "Schedule", duration: "PT2H", repeatFrequency: "Daily", startTime: "11:00", endTime: "13:00" },
    location: {
      "@type": "Place",
      name: "EV Charm Training Centre",
      address: {
        "@type": "PostalAddress",
        streetAddress: "C-401, 4th Floor, GGSIPU East Campus, Vishwas Nagar Extension",
        addressLocality: "Shahdara",
        addressRegion: "Delhi",
        postalCode: "110032",
        addressCountry: "IN",
      },
    },
  },
};

const trainingBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Mazout Electric", item: EVC_SITE },
    { "@type": "ListItem", position: 2, name: "EV Charm", item: `${EVC_SITE}/evcharm` },
    { "@type": "ListItem", position: 3, name: "EV Repairing Course in Delhi", item: TRAINING_URL },
  ],
};

const trainingFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: EVC_TRAINING_FAQ.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export const evcJsonLd = (m: EvcPageMeta) =>
  m === EVC_HOME
    ? [organization, localBusiness, webPage(m)]
    : m === EVC_TRAINING
      ? [organization, course, trainingBreadcrumb, trainingFaq, webPage(m)]
      : [organization, webPage(m)];

/** Open Graph tags. No Twitter card on EV Charm pages — it isn't on X. */
export const evcSocial = (m: EvcPageMeta) => ({
  "og:type": "website",
  "og:site_name": EVC_NAME,
  "og:locale": "en_IN",
  "og:title": m.ogTitle ?? m.title,
  "og:description": m.ogDescription ?? m.description,
  "og:url": `${EVC_SITE}${m.path}`,
  "og:image": EVC_OG_IMAGE,
  "og:image:secure_url": EVC_OG_IMAGE,
  "og:image:type": "image/png",
  "og:image:width": "1200",
  "og:image:height": "630",
  "og:image:alt": "EV Charm logo",
});

export const evcRobots = "index, follow, max-image-preview:large, max-snippet:-1";
