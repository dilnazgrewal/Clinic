import { clinic } from '../data/clinic';
import { appointmentMessage, estimateMessage } from './messages';

/** wa.me link with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const text = message ?? appointmentMessage();
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function bookFor(treatment: string): string {
  return whatsappLink(appointmentMessage({ treatment }));
}

export function estimateFor(treatment: string): string {
  return whatsappLink(estimateMessage(treatment));
}

export const telLink = `tel:${clinic.phoneTel}`;

/** Label for call buttons: the number once known, otherwise "Call now". */
export const callLabel = clinic.phoneDisplay ?? 'Call now';

/** Address line, skipping parts that are not filled in yet. */
export function fullAddress(): string {
  const a = clinic.address;
  const parts = [a.line1, a.area, a.city, a.pincode ? `${a.state} ${a.pincode}` : a.state].filter(Boolean);
  return parts.join(', ');
}

export function directionsLink(): string {
  if (clinic.geo) return `https://www.google.com/maps/dir/?api=1&destination=${clinic.geo.lat},${clinic.geo.lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${clinic.name}, ${clinic.address.city}`)}`;
}

export function mapEmbedSrc(): string {
  const q = clinic.geo ? `${clinic.geo.lat},${clinic.geo.lng}` : `${clinic.name}, ${clinic.address.city}`;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
}

/** "17:00" -> "5 PM", "10:30" -> "10:30 AM" */
export function to12h(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hh}:${String(m).padStart(2, '0')} ${suffix}` : `${hh} ${suffix}`;
}

/** Groups identical days: "Mon–Sat: 10 AM–2 PM, 5 PM–8 PM", "Sun: Closed". */
export function hoursSummary(): { days: string; time: string }[] {
  const rows: { days: string; time: string }[] = [];
  let start = 0;
  const label = (i: number) =>
    clinic.hours[i].slots.length ? clinic.hours[i].slots.map(([a, b]) => `${to12h(a)} – ${to12h(b)}`).join(', ') : 'Closed';
  for (let i = 1; i <= clinic.hours.length; i++) {
    if (i === clinic.hours.length || label(i) !== label(start)) {
      const days = i - 1 === start ? clinic.hours[start].short : `${clinic.hours[start].short}–${clinic.hours[i - 1].short}`;
      rows.push({ days, time: label(start) });
      start = i;
    }
  }
  return rows;
}
