// Booking storage. Bookings live only in this browser's localStorage.
// Nothing is sent to a server, and the guest's email is never stored.
import { site, formatTime } from '../data/site';
import { areaLabels, parseKey, slotsFor, seeded, type Area } from './availability';

export type Status = 'booked' | 'seated' | 'no-show' | 'cancelled';

export type Booking = {
  ref: string;
  date: string; // YYYY-MM-DD
  time: number; // minutes after midnight
  area: Area;
  party: number;
  name: string;
  occasion?: string;
  createdAt: string;
  status: Status;
  source: 'this-browser' | 'sample';
};

const KEY = 'malachite.bookings.v1';
const HOST_KEY = 'malachite.host-status.v1';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode or storage full: booking still works for this page view */
  }
}

export function listBookings(): Booking[] {
  return read<Booking[]>(KEY, []).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
}

export function takenKeys(): Set<string> {
  return new Set(listBookings().filter((b) => b.status !== 'cancelled').map((b) => `${b.date}|${b.time}|${b.area}`));
}

export function newRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  const buf = new Uint32Array(4);
  crypto.getRandomValues(buf);
  buf.forEach((n) => (s += chars[n % chars.length]));
  return `MAL-${s}`;
}

export function addBooking(b: Omit<Booking, 'ref' | 'createdAt' | 'status' | 'source'>): Booking {
  const booking: Booking = { ...b, ref: newRef(), createdAt: new Date().toISOString(), status: 'booked', source: 'this-browser' };
  write(KEY, [...listBookings(), booking]);
  return booking;
}

export function setStatus(ref: string, status: Status) {
  const mine = listBookings();
  const i = mine.findIndex((b) => b.ref === ref);
  if (i >= 0) {
    mine[i].status = status;
    write(KEY, mine);
  } else {
    const overrides = read<Record<string, Status>>(HOST_KEY, {});
    overrides[ref] = status;
    write(HOST_KEY, overrides);
  }
}

export function resetDemo() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem(HOST_KEY);
  } catch {
    /* ignore */
  }
}

export function describe(b: Pick<Booking, 'date' | 'time' | 'party' | 'area'>) {
  const d = parseKey(b.date);
  const day = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  return {
    when: `${day} · ${formatTime(b.time)}`,
    guests: `${b.party} · ${areaLabels[b.area].toLowerCase()}`,
  };
}

/** A real .ics file the guest can add to their calendar (floating local time). */
export function icsFor(b: Booking): string {
  const d = parseKey(b.date);
  const start = new Date(d);
  start.setMinutes(b.time);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const f = (x: Date) =>
    `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, '0')}${String(x.getDate()).padStart(2, '0')}T${String(
      x.getHours(),
    ).padStart(2, '0')}${String(x.getMinutes()).padStart(2, '0')}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const a = site.address;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Malachite//Reservations//EN',
    'CALSCALE:GREGORIAN',
    // Times are the restaurant's local time, so guests in other time zones see the right hour.
    // The rules below are US Pacific time; update them if site.timeZone changes.
    'BEGIN:VTIMEZONE', `TZID:${site.timeZone}`,
    'BEGIN:DAYLIGHT', 'TZOFFSETFROM:-0800', 'TZOFFSETTO:-0700', 'TZNAME:PDT', 'DTSTART:19700308T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'END:DAYLIGHT',
    'BEGIN:STANDARD', 'TZOFFSETFROM:-0700', 'TZOFFSETTO:-0800', 'TZNAME:PST', 'DTSTART:19701101T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${b.ref}@malachite`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${site.timeZone}:${f(start)}`,
    `DTEND;TZID=${site.timeZone}:${f(end)}`,
    `SUMMARY:Malachite · table for ${b.party}`,
    `LOCATION:${a.street}\\, ${a.neighborhood}\\, ${a.city}`,
    `DESCRIPTION:Demo booking ${b.ref}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

const FIRST = ['Ava', 'Rafael', 'Mina', 'Theo', 'Lucía', 'Kenji', 'Amara', 'Noah', 'Priya', 'Mateo', 'Hana', 'Elias', 'Zoe', 'Omar', 'Ines', 'Jonah', 'Sofia', 'Kai'];
const LAST = ['Alvarez', 'Okafor', 'Lindqvist', 'Nguyen', 'Haddad', 'Moreau', 'Kowalski', 'Tanaka', 'Rossi', 'Mensah', 'Patel', 'Ibarra', 'Novak', 'Chen', 'Duarte', 'Sato'];

/** Seeded SAMPLE bookings for the host page, derived from the same availability seed. */
export function sampleBookings(date: string, today: Date, nowMinutes: number): Booking[] {
  const overrides = read<Record<string, Status>>(HOST_KEY, {});
  const d = parseKey(date);
  const booked = slotsFor(date, 2).filter((s) => !s.available);
  return booked.map((s, i) => {
    const r = seeded(`${date}|sample|${i}`);
    const ref = `WEB-${date.slice(5).replace('-', '')}${String(i).padStart(2, '0')}`;
    let status: Status;
    const roll = r();
    const isPast = d < today || (d.getTime() === today.getTime() && s.time < nowMinutes - 15);
    if (isPast) status = roll < 0.8 ? 'seated' : roll < 0.9 ? 'no-show' : 'cancelled';
    else status = roll < 0.9 ? 'booked' : 'cancelled';
    const party = s.area === 'counter' ? 2 : 2 + Math.floor(r() * 5);
    return {
      ref,
      date,
      time: s.time,
      area: s.area,
      party,
      name: `${FIRST[Math.floor(r() * FIRST.length)]} ${LAST[Math.floor(r() * LAST.length)][0]}.`,
      createdAt: '',
      status: overrides[ref] ?? status,
      source: 'sample',
    };
  });
}
