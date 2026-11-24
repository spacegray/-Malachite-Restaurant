// Simulated availability for the DEMO reservation flow.
// Nothing here talks to a server: "booked" slots come from a seeded random number per date,
// so the same date always looks the same, on every device and every visit.
import { hours, closedDates, site } from '../data/site';
import { events } from '../data/events';

export type Area = 'dining' | 'counter' | 'bar';
export type Seating = Area | 'any';
export type Slot = { time: number; area: Area; available: boolean };
export type DayStatus = 'closed' | 'past' | 'full' | 'few' | 'open';

export const areaLabels: Record<Area, string> = {
  dining: 'Dining room',
  counter: 'Hearth counter',
  bar: 'Bar',
};

export const BOOKING_WINDOW_DAYS = 90;

export function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function parseKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** "Today" in the restaurant's time zone, as a local Date at midnight. */
export function restaurantToday(now = new Date()): Date {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: site.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
  return parseKey(parts);
}

/** Minutes after midnight right now in the restaurant's time zone. */
export function restaurantMinutes(now = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return h * 60 + m;
}

// Small deterministic PRNG (FNV-1a hash → mulberry32).
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function seeded(seed: string): () => number {
  let a = hash(seed);
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function eventOn(key: string) {
  return events.find((e) => e.date === key);
}

export function isOpenDay(key: string): boolean {
  return !!hours[parseKey(key).getDay()] && !closedDates.includes(key);
}

/** Times offered for each area on a given date (before availability is applied). */
export function slotTimes(key: string): { time: number; area: Area }[] {
  const day = hours[parseKey(key).getDay()];
  if (!day || closedDates.includes(key)) return [];
  const out: { time: number; area: Area }[] = [];
  const [open, close] = day.kitchen;
  const lastDinner = Math.min(close - 90, 21 * 60 + 30);
  for (let t = open + 30; t <= lastDinner; t += 30) {
    out.push({ time: t, area: 'dining' }, { time: t, area: 'counter' });
  }
  // Late bar seats (only on nights the bar runs past 11 pm).
  for (let t = 22 * 60 + 30; t <= day.bar - 60; t += 30) out.push({ time: t, area: 'bar' });
  return out;
}

/** Seeded availability. `taken` holds "date|time|area" keys of bookings made in this browser. */
export function slotsFor(key: string, party = 2, taken: Set<string> = new Set()): Slot[] {
  const day = parseKey(key).getDay();
  const ev = eventOn(key);
  const base = day === 5 || day === 6 ? 0.5 : day === 0 ? 0.32 : 0.28;
  return slotTimes(key).map(({ time, area }) => {
    if (ev?.soldOut) return { time, area, available: false };
    const rnd = seeded(`${key}|${time}|${area}`)();
    let p = base;
    if (time >= 19 * 60 && time <= 20 * 60) p += 0.25; // peak
    if (area === 'counter') p += 0.12; // fewer seats
    if (ev) p += 0.22;
    p += Math.max(0, party - 2) * 0.07;
    const available = rnd >= p && !taken.has(`${key}|${time}|${area}`);
    return { time, area, available };
  });
}

export function dayStatus(key: string, today: Date, party = 2, taken?: Set<string>): DayStatus {
  const d = parseKey(key);
  if (d < today) return 'past';
  if (!isOpenDay(key)) return 'closed';
  const max = new Date(today);
  max.setDate(max.getDate() + BOOKING_WINDOW_DAYS);
  if (d > max) return 'closed';
  const slots = slotsFor(key, party, taken).filter((s) => s.area !== 'bar');
  const free = slots.filter((s) => s.available).length;
  if (!slots.length || free === 0) return 'full';
  return free / slots.length < 0.35 ? 'few' : 'open';
}
