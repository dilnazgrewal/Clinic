/**
 * TEMPORARY stock photos (Unsplash License: free to use, no attribution required).
 * Replace each one with the clinic's own photos before launch. Put files in
 * public/images/ and change the value to e.g. '/images/hero.jpg'.
 */

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  hero: u('1619691249147-c5689d88016b'),           // dentist explaining a digital scan to a patient
  doctor: u('1777793389944-f7165259a05c'),         // TODO: replace with Dr. Gagan's real photo
  consult: u('1606811842243-af7e16970c1f'),        // dentist talking a patient through treatment (home "Your dentist" background)
  clinicRoom: u('1629909613654-28e377c37b09'),     // modern dental room
  clinicChair: u('1598256989800-fe5f95da9787'),
  team: u('1588776814546-daab30f310ce'),           // dentists at work
  smile: u('1758273239858-e2090a60b45d'),          // smiling young woman
  tools: u('1771442873038-dda05b6ca447'),          // gloved hand with instruments
  scan: u('1600170311833-c2cf5280ce49'),           // dental scan on tablet
  xray: u('1588776814546-1ffcf47267a5'),
  toothModel: u('1777793389944-f7165259a05c'),
};

/** One photo per treatment slug. */
export const treatmentPhotos: Record<string, string> = {
  'dental-checkup-cleaning': u('1606811971618-4486d14f3f99'),
  'root-canal-treatment': u('1588776814546-1ffcf47267a5'),
  'dental-implants': u('1593022356769-11f762e25ed9'),
  'braces-aligners': u('1777793636393-a0fec488f3fb'),
  'crowns-bridges': u('1771442873035-474765b40ac6'),
  'tooth-extraction': u('1606811856475-5e6fcdc6e509'),
  'teeth-whitening': u('1654373535457-383a0a4d00f9'),
  'kids-dentistry': u('1598256989800-fe5f95da9787'), // neutral dental chair; replace with a real photo
  dentures: u('1468493858157-0da44aaf1d13'),
};

/** Sized, compressed URL for a photo (works for Unsplash; local paths pass through). */
export function sized(src: string, w: number, h?: number): string {
  if (!src.startsWith('https://images.unsplash.com')) return src;
  const crop = h ? `&h=${h}&fit=crop&crop=faces,entropy` : '';
  return `${src}?w=${w}${crop}&q=70&auto=format`;
}

export function srcset(src: string, widths: number[], ratio?: number): string {
  return widths.map((w) => `${sized(src, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`).join(', ');
}
