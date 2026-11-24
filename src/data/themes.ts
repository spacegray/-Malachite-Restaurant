// BRAND KIT + THEMES. Each theme is a set of CSS custom properties applied to <html data-theme="…">.
// The brand kit section and /brand page read from here, and the theme switcher re-skins the whole site.
// Contrast ratios were checked against WCAG 2.x (see README).

export type Swatch = { name: string; hex: string; role: string; gradient?: string };

export type Theme = {
  id: 'night' | 'emerald' | 'riviera';
  name: string;
  summary: string;
  vars: Record<string, string>;
  swatches: Swatch[];
};

export const themes: Theme[] = [
  {
    id: 'night',
    name: 'Night gold',
    summary: 'Nightlife, fire and gold. Bold expanded type. This is the site as designed.',
    vars: {
      '--bg': '#0A0907',
      '--panel': '#14110D',
      '--panel-2': '#1C1813',
      '--text': '#F4EEE3',
      '--muted': 'rgba(244,238,227,.68)',
      '--line': 'rgba(201,165,91,.28)',
      '--accent': '#C9A55B',
      '--accent-hi': '#F1D597',
      '--accent-lo': '#8A6A2E',
      '--hot': '#E2622B',
      '--hot-2': '#F39A3D',
      '--gem': '#1E7A5E',
      '--on-accent': '#0A0907',
      '--photo-shade': '10,9,7',
      '--font-display': '"Archivo", ui-sans-serif, system-ui, sans-serif',
      '--display-stretch': '125%',
      '--display-weight': '800',
      '--display-case': 'uppercase',
      '--display-track': '-0.025em',
    },
    swatches: [
      { name: 'Night', hex: '#0A0907', role: 'Background' },
      { name: 'Charcoal', hex: '#14110D', role: 'Panels' },
      { name: 'Gold', hex: '#C9A55B', role: 'Accents, buttons', gradient: 'linear-gradient(100deg,#8A6A2E,#F1D597 45%,#C9A55B)' },
      { name: 'Cream', hex: '#F4EEE3', role: 'Text' },
      { name: 'Ember', hex: '#E2622B', role: 'Late night' },
      { name: 'Flame', hex: '#F39A3D', role: 'Live status' },
      { name: 'Malachite', hex: '#1E7A5E', role: 'Gem, leaf', gradient: 'linear-gradient(135deg,#5cc9a4,#1E7A5E 45%,#0F3D2F)' },
    ],
  },
  {
    id: 'emerald',
    name: 'Emerald velvet',
    summary: 'Candlelit and classic. Serif-led headlines, velvet green and oxblood.',
    vars: {
      '--bg': '#0b3a2e',
      '--panel': '#0f4a3a',
      '--panel-2': '#125541',
      '--text': '#F4EEE3',
      '--muted': 'rgba(244,238,227,.74)',
      '--line': 'rgba(201,165,91,.34)',
      '--accent': '#D4B46E',
      '--accent-hi': '#E9CF8F',
      '--accent-lo': '#9C7B3A',
      '--hot': '#B0343B',
      '--hot-2': '#D9A43A',
      '--gem': '#6B1E23',
      '--on-accent': '#0b3a2e',
      '--photo-shade': '11,58,46',
      '--font-display': '"Fraunces", ui-serif, Georgia, serif',
      '--display-stretch': '100%',
      '--display-weight': '400',
      '--display-case': 'none',
      '--display-track': '-0.02em',
    },
    swatches: [
      { name: 'Velvet', hex: '#0b3a2e', role: 'Background' },
      { name: 'Velvet lift', hex: '#0f4a3a', role: 'Panels' },
      { name: 'Gold', hex: '#C9A55B', role: 'Accents' },
      { name: 'Cream', hex: '#F4EEE3', role: 'Text' },
      { name: 'Oxblood', hex: '#6B1E23', role: 'Depth' },
      { name: 'Saffron', hex: '#D9A43A', role: 'Highlights' },
    ],
  },
  {
    id: 'riviera',
    name: 'Riviera day',
    summary: 'Brunch and terrace. Sun-washed cream, terracotta and olive.',
    vars: {
      '--bg': '#F6EFE4',
      '--panel': '#EFE5D6',
      '--panel-2': '#E7DAC6',
      '--text': '#2E2119',
      '--muted': 'rgba(46,33,25,.74)',
      '--line': 'rgba(110,123,74,.38)',
      '--accent': '#9A4724',
      '--accent-hi': '#B5562E',
      '--accent-lo': '#7E3A1D',
      '--hot': '#9A4724',
      '--hot-2': '#5A6638',
      '--gem': '#6E7B4A',
      '--on-accent': '#FFF8EE',
      '--photo-shade': '246,239,228',
      '--font-display': '"Archivo", ui-sans-serif, system-ui, sans-serif',
      '--display-stretch': '100%',
      '--display-weight': '600',
      '--display-case': 'none',
      '--display-track': '-0.03em',
    },
    swatches: [
      { name: 'Linen', hex: '#F6EFE4', role: 'Background' },
      { name: 'Sand', hex: '#EFE5D6', role: 'Panels' },
      { name: 'Terracotta', hex: '#B5562E', role: 'Accents' },
      { name: 'Espresso', hex: '#2E2119', role: 'Text' },
      { name: 'Olive', hex: '#6E7B4A', role: 'Leaf, tags' },
    ],
  },
];

export const typeSpecimens = [
  { sample: 'Aa', family: 'Archivo Expanded · ExtraBold', role: 'Display and headlines. Uppercase, tight tracking, 48–190 px.', className: 'display' },
  { sample: 'Aa', family: 'Fraunces · Light italic', role: 'The accent word in every headline. The soft voice.', className: 'accent' },
  { sample: 'Aa', family: 'Space Grotesk · 400 / 500', role: 'Body, labels and the booking interface. Tracked caps for eyebrows.', className: 'body' },
];

export const themeCss = themes
  .map((t) => {
    const sel = t.id === 'night' ? ':root, [data-theme="night"]' : `[data-theme="${t.id}"]`;
    return `${sel}{${Object.entries(t.vars)
      .map(([k, v]) => `${k}:${v}`)
      .join(';')}}`;
  })
  .join('\n');

/** WCAG 2.x contrast ratio between two hex colours (used to print real numbers in the brand kit). */
export function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return Math.round(((x + 0.05) / (y + 0.05)) * 10) / 10;
}

/** Text/background pairs checked for each theme. */
export function contrastPairs(t: Theme) {
  const v = t.vars;
  return [
    { label: 'Text on background', fg: v['--text'], bg: v['--bg'] },
    { label: 'Text on panels', fg: v['--text'], bg: v['--panel'] },
    { label: 'Accent on background', fg: v['--accent'], bg: v['--bg'] },
    { label: 'Button text on accent', fg: v['--on-accent'], bg: v['--accent'] },
  ].map((p) => ({ ...p, ratio: contrast(p.fg, p.bg) }));
}
