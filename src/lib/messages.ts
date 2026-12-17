/**
 * Pre-filled WhatsApp messages. Edit the wording here and every button updates.
 * Written as complete sentences: no blanks to fill and no formatting symbols.
 */
import { clinic } from '../data/clinic';

const greeting = `Hello ${clinic.name},`;
const compose = (...paragraphs: string[]) => [greeting, ...paragraphs, 'Thank you.'].join('\n\n');

type Booking = {
  /** Full treatment name, e.g. "Root Canal Treatment" or "a general dental check-up". */
  treatment?: string;
  /** "Today" | "Tomorrow" | "This week" */
  day?: string;
  /** "Morning" | "Evening" */
  time?: string;
  /** Optional rough start time within the session, e.g. "11 AM". */
  slot?: string;
  doctor?: string;
};

const dayPhrase: Record<string, string> = { Today: 'today', Tomorrow: 'tomorrow', 'This week': 'later this week' };

/** "Today" -> "today"; a specific date such as "Thursday, 24 December" -> "on Thursday, 24 December". */
const when = (day: string) => dayPhrase[day] ?? `on ${day}`;

export function appointmentMessage({ treatment, day, time, slot, doctor }: Booking = {}): string {
  const request = `I would like to schedule an appointment${doctor ? ` with ${doctor}` : ''}${treatment ? ` for ${treatment}` : ' at your clinic'}.`;
  if (day && time) {
    const t = time.toLowerCase();
    const pref = `I would prefer ${/^[aeiou]/.test(t) ? 'an' : 'a'} ${t} appointment ${when(day)}${slot ? `, at around ${slot}` : ''}, if available.`;
    return compose(`${request} ${pref}`, 'Please let me know a convenient time.');
  }
  return compose(`${request} Could you please let me know the earliest available slot?`);
}

export function estimateMessage(treatment: string): string {
  return compose(
    `I would like to know the approximate cost of ${treatment}. I understand the final estimate will be shared after an examination.`,
    'Could you please share the details?',
  );
}

export function emergencyMessage(): string {
  return compose('I am experiencing a dental emergency and would like to be seen as soon as possible. Could you please let me know the earliest available time?');
}

export function queryMessage(): string {
  return compose('I have a few questions about your dental services. Could you please assist me?');
}

export function outstationMessage(): string {
  return compose(
    'I will be travelling to Jammu for dental treatment and would like to plan my appointments in advance.',
    'Could you please guide me on how the visits can be scheduled during my stay?',
  );
}
