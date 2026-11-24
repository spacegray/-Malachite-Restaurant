// Restaurant details. Everything here is SAMPLE data for a fictional concept restaurant.
// It feeds the nav status, the Visit section, the footer, the reservation rules and the JSON-LD.

export const site = {
  name: 'Malachite',
  tagline: 'Wood-fired kitchen and cocktail lounge in Little Italy, San Diego',
  description:
    'Malachite is a concept demo: a fictional wood-fired Mediterranean kitchen and cocktail bar in Little Italy, San Diego, designed and built by Ayla Basha. Not a real restaurant; no real bookings are made.',
  cuisine: ['Mediterranean', 'Wood-fired', 'Cocktail bar'],
  priceRange: '$$$',
  timeZone: 'America/Los_Angeles',
  // Clearly fake contact details (555 numbers and example.com are reserved for fiction and docs).
  address: {
    street: '1200 Example Ave',
    neighborhood: 'Little Italy',
    city: 'San Diego',
    region: 'CA',
    postalCode: '92101',
    country: 'US',
  },
  phone: '(619) 555-0142',
  phoneE164: '+16195550142',
  email: 'hello@example.com',
  designer: { name: 'Ayla Basha', url: 'https://aylabasha.dev' },
  // Private dining
  privateRoom: { name: 'The vault room', min: 12, max: 30 },
  maxOnlineParty: 6,
};

/** Minutes after midnight. Values past 24*60 run into the next morning (e.g. 25*60 = 1 am). */
export type DayHours = { kitchen: [number, number]; bar: number } | null;

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

// Index 0 = Sunday … 6 = Saturday (same as Date.getDay()).
export const hours: DayHours[] = [
  { kitchen: [h(16), h(21)], bar: h(22) }, // Sun
  null, // Mon closed
  null, // Tue closed
  { kitchen: [h(17), h(22)], bar: h(23) }, // Wed
  { kitchen: [h(17), h(22)], bar: h(23) }, // Thu
  { kitchen: [h(17), h(24)], bar: h(25) }, // Fri (late kitchen till midnight, bar till 1 am)
  { kitchen: [h(17), h(24)], bar: h(25) }, // Sat
];

/** Extra closed dates (YYYY-MM-DD). */
export const closedDates = ['2026-12-25', '2027-01-01'];

export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function formatTime(min: number): string {
  const m = ((min % 1440) + 1440) % 1440;
  const hh = Math.floor(m / 60);
  const mm = m % 60;
  if (hh === 0 && mm === 0) return '12 am';
  const suffix = hh < 12 ? 'am' : 'pm';
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return mm ? `${h12}:${String(mm).padStart(2, '0')} ${suffix}` : `${h12} ${suffix}`;
}

/** Rows for the hours table, grouping identical consecutive days. Starts on Monday. */
export function hoursRows() {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const short = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const rows: { days: string; kitchen: string; bar: string }[] = [];
  let i = 0;
  while (i < order.length) {
    const d = order[i];
    const key = JSON.stringify(hours[d]);
    let j = i;
    while (j + 1 < order.length && JSON.stringify(hours[order[j + 1]]) === key) j++;
    const days = i === j ? short[d] : `${short[d]}–${short[order[j]]}`;
    const hh = hours[d];
    rows.push({
      days,
      kitchen: hh ? `${formatTime(hh.kitchen[0])} – ${formatTime(hh.kitchen[1])}` : 'Closed',
      bar: hh ? `till ${formatTime(hh.bar)}` : '',
    });
    i = j + 1;
  }
  return rows;
}
