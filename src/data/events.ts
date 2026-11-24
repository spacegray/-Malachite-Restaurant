// NIGHTS / EVENTS. Sample events for a fictional restaurant. Edit freely.
//   when:   the label shown on the left (keep it short).
//   date:   optional YYYY-MM-DD. If set, "Reserve" opens the booking calendar on that date,
//           and the calendar marks the day with a ✦.
//   action: 'reserve' | 'walk-in' | 'free'
//   soldOut: marks the date as full in the demo calendar.

export type NightEvent = {
  when: string;
  title: string;
  description: string;
  date?: string;
  action: 'reserve' | 'walk-in' | 'free';
  soldOut?: boolean;
};

export const events: NightEvent[] = [
  {
    when: 'Every Thu',
    title: 'Vinyl in the lounge',
    description: 'Records from the back bar, 8 pm till close.',
    action: 'free',
  },
  {
    when: 'Fri Dec 11',
    title: 'Winemaker supper',
    description: 'Five courses from the fire, five pours.',
    date: '2026-12-11',
    action: 'reserve',
  },
  {
    when: 'Fri–Sat',
    title: 'Late kitchen till 12',
    description: 'Bar menu from 10 pm. Bar seats held for walk-ins.',
    action: 'walk-in',
  },
  {
    when: 'Thu Dec 31',
    title: "New Year's at the fire",
    description: 'One seating, set menu, a glass at midnight.',
    date: '2026-12-31',
    action: 'reserve',
    soldOut: true,
  },
];
