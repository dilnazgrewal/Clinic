/**
 * All clinic details live here. Change a value once and every page updates.
 *
 * Values set to `null` are not known yet. The site hides them (or shows a
 * neutral fallback) until they are filled in, so pages always look finished.
 */

export type DayHours = { day: string; short: string; slots: [string, string][] }; // 24h "HH:MM"

export const clinic = {
  name: 'Dr. Gagan Dental Care',
  tagline: 'Dentist in Jammu, J&K',

  // Contact. TODO: real numbers.
  /** Shown on buttons, e.g. '+91 98765 43210'. null = buttons just say "Call". */
  phoneDisplay: '+91 70060 65776' as null | string,
  phoneTel: '+917006065776',
  /** WhatsApp number in international format, digits only (no +, spaces or dashes). */
  whatsapp: '917006065776',
  whatsappDisplay: '+91 70060 65776',
  email: null as null | string,

  // Location. TODO: copy exactly from the Google Maps listing.
  address: {
    line1: null as null | string,
    area: null as null | string,
    city: 'Jammu',
    state: 'Jammu and Kashmir',
    pincode: null as null | string,
    landmark: null as null | string,
    country: 'IN',
  },
  /** Exact coordinates (Google Maps → right-click the pin → copy coordinates). */
  geo: null as null | { lat: number; lng: number },
  googleMapsUrl: null as null | string,
  googleReviewsUrl: null as null | string,
  /** Overall Google rating, e.g. { rating: 4.9, count: 120 }. Hidden until filled. */
  googleRating: null as null | { rating: number; count: number },

  parking: null as null | string,
  payments: ['Cash', 'UPI', 'Cards'],

  /** Hours in 24h format. Empty = closed. TODO: confirm with clinic. */
  hours: [
    { day: 'Monday', short: 'Mon', slots: [['10:00', '14:00'], ['17:00', '20:00']] },
    { day: 'Tuesday', short: 'Tue', slots: [['10:00', '14:00'], ['17:00', '20:00']] },
    { day: 'Wednesday', short: 'Wed', slots: [['10:00', '14:00'], ['17:00', '20:00']] },
    { day: 'Thursday', short: 'Thu', slots: [['10:00', '14:00'], ['17:00', '20:00']] },
    { day: 'Friday', short: 'Fri', slots: [['10:00', '14:00'], ['17:00', '20:00']] },
    { day: 'Saturday', short: 'Sat', slots: [['10:00', '14:00'], ['17:00', '20:00']] },
    { day: 'Sunday', short: 'Sun', slots: [] },
  ] as DayHours[],
  emergencyNote: 'Message us on WhatsApp, even outside clinic hours, and we will guide you.',

  yearsOfPractice: null as null | number,

  social: {
    instagram: null as null | string,
    facebook: null as null | string,
    youtube: null as null | string,
  },
};

export type Doctor = {
  slug: string;
  name: string;
  title: string;
  qualifications: string | null;
  registration: string | null;
  experienceYears: number | null;
  bio: string[];
  interests: string[];
  education: { degree: string; institute: string; year?: string }[];
  memberships: string[];
};

export const doctors: Doctor[] = [
  {
    slug: 'dr-gagan',
    name: 'Dr. Gagan', // TODO: full name
    title: 'Dental Surgeon',
    qualifications: null, // TODO e.g. 'BDS, MDS (Endodontics)'
    registration: null, // TODO: State Dental Council registration number
    experienceYears: null, // TODO
    bio: [
      // TODO: replace with Dr. Gagan's own introduction.
      'Dr. Gagan leads the clinic with a simple approach: explain clearly, treat gently, and save natural teeth wherever possible.',
    ],
    interests: ['Root canal treatment', 'Dental implants', 'Smile design', 'Family dentistry'], // TODO: confirm
    education: [], // TODO e.g. { degree: 'BDS', institute: '…', year: '2012' }
    memberships: [], // TODO e.g. 'Indian Dental Association'
  },
];

/** Equipment. TODO: keep only what the clinic actually has. */
export const technology = [
  { title: 'Digital X-ray', text: 'Instant images, much lower radiation.', icon: 'xray' },
  { title: 'Full-mouth OPG', text: 'One scan to plan implants and braces.', icon: 'scan' },
  { title: 'Rotary root canal', text: 'Smoother, shorter RCT visits.', icon: 'rotary' },
  { title: 'Intraoral camera', text: 'See exactly what the dentist sees.', icon: 'camera' },
  { title: 'Comfortable chair', text: 'Fully adjustable, good lighting.', icon: 'chair' },
  { title: 'Air-conditioned', text: 'Calm and comfortable all year.', icon: 'air' },
];

export const sterilisationSteps = [
  { title: 'Clean', text: 'Ultrasonic cleaning removes all debris.', icon: 'sparkle' },
  { title: 'Seal', text: 'Packed in pouches with a colour indicator.', icon: 'shield' },
  { title: 'Sterilise', text: 'High-pressure steam in an autoclave.', icon: 'rotary' },
  { title: 'Open for you', text: 'Pouch opened at your chair. Single-use disposables.', icon: 'check' },
];
