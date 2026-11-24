// THE MENU. Edit this file to change what appears in the menu tabs.
// Sample dishes and prices for a fictional restaurant.
//
// Structure: tabs → sections → items.
//   price: a number (shown as-is), a string like 'MP' (market price), or a pair for glass / bottle wines.
//   tags:  any of 'V' (vegetarian), 'VG' (vegan), 'GF' (gluten-free), '0%' (zero proof).
//   note:  optional small line shown under the section title.
//   spot:  optional. Links a dish or drink to its cutout in a photo (see src/data/spotlight.ts).
//          Hovering, focusing or tapping the name switches to that photo, dims it and lights up the item.
//   photos: optional on a tab. Two or more photo keys turn the tab photo into a slideshow,
//          usually one photo per section, in section order.

export type Tag = 'V' | 'VG' | 'GF' | '0%';

export type MenuItem = {
  name: string;
  description?: string;
  price: number | string | [number, number];
  tags?: Tag[];
  spot?: SpotKey;
};

export type PhotoKey =
  | 'dinner-start' | 'dinner-fire' | 'dinner-late'
  | 'lounge-cocktails' | 'crystal-cocktails' | 'cocktails'
  | 'wine-pour' | 'dessert-spread';
export type SpotKey =
  | 'bread' | 'octopus' | 'crudo' | 'beets' | 'lamb' | 'pizza' | 'gnocchi' | 'fritto' | 'greens' | 'rice'
  | 'rose' | 'martini' | 'violet' | 'boulevardier' | 'old-fashioned' | 'saffron' | 'bianco' | 'amaro' | 'golden' | 'tonic';

export type MenuSection = { title: string; note?: string; late?: boolean; items: MenuItem[] };

export type MenuTab = {
  id: string;
  label: string;
  headline: [string, string]; // [bold words, italic accent word]
  intro?: string;
  photo: PhotoKey;
  photos?: PhotoKey[];
  photoCaption: string;
  sections: MenuSection[];
};

export const menu: MenuTab[] = [
  {
    id: 'dinner',
    label: 'Dinner',
    headline: ["Tonight's", 'table.'],
    photo: 'dinner-start',
    photos: ['dinner-start', 'dinner-fire', 'dinner-late'],
    photoCaption: 'To start',
    sections: [
      {
        title: 'To start',
        items: [
          { name: 'Hearth bread', description: 'Baked to order, cultured butter, smoked salt', price: 9, tags: ['V'], spot: 'bread' },
          { name: 'Charred octopus', description: 'Saffron aioli, blistered lemon', price: 24, tags: ['GF'], spot: 'octopus' },
          { name: 'Crudo, citrus and chili', description: 'Day-boat fish, olive oil, sea salt', price: 21, tags: ['GF'], spot: 'crudo' },
          { name: 'Ember-roasted beets', description: 'Labneh, pistachio dukkah', price: 16, tags: ['V', 'GF'], spot: 'beets' },
        ],
      },
      {
        title: 'From the oak fire',
        items: [
          { name: 'Whole branzino', description: 'Fennel, citrus, green olive', price: 38, tags: ['GF'] },
          { name: 'Lamb shoulder, slow oak', description: 'Pomegranate molasses, soft herbs', price: 44, tags: ['GF'], spot: 'lamb' },
          { name: 'Pizza bianca', description: 'Stracciatella, lemon, hot honey', price: 22, tags: ['V'], spot: 'pizza' },
          { name: 'Malachite gnocchi', description: 'Herb oil, brown butter, pecorino', price: 26, tags: ['V'], spot: 'gnocchi' },
        ],
      },
      {
        title: 'Late · Fri–Sat',
        note: 'From 10 pm, at the bar',
        late: true,
        items: [
          { name: 'Fritto misto in a cone', description: 'Lemon, aioli', price: 16, spot: 'fritto' },
          { name: 'Coal-blistered greens', description: 'Garlic, chili, lemon', price: 12, tags: ['VG', 'GF'], spot: 'greens' },
          { name: 'Saffron rice, crisp bottom', description: 'For two or more', price: 14, tags: ['VG', 'GF'], spot: 'rice' },
          { name: 'Market vegetables', description: 'Whatever the farm sends', price: 'MP', tags: ['V'] },
        ],
      },
    ],
  },
  {
    id: 'cocktails',
    label: 'Cocktails',
    headline: ["Tonight's", 'pour.'],
    photo: 'lounge-cocktails',
    photos: ['lounge-cocktails', 'crystal-cocktails', 'cocktails'],
    photoCaption: 'The crystal bar',
    sections: [
      {
        title: 'The crystal bar',
        items: [
          { name: 'Black rose sour', description: 'Gin, hibiscus, rose, lemon, egg white', price: 18, spot: 'rose' },
          { name: 'Dirty olive martini', description: 'Gin or vodka, dry vermouth, olive brine, three olives', price: 19, spot: 'martini' },
          { name: 'Violet highball', description: 'Gin, butterfly pea, lemon, mint, soda', price: 16, spot: 'violet' },
          { name: 'Ember boulevardier', description: 'Bourbon, bitter red aperitivo, sweet vermouth, orange', price: 18, spot: 'boulevardier' },
        ],
      },
      {
        title: 'Classics, our way',
        items: [
          { name: 'Fireside old fashioned', description: 'Bourbon, demerara, orange bitters, orange peel', price: 17, spot: 'old-fashioned' },
          { name: 'Saffron sour', description: 'Mezcal, saffron honey, lemon, egg white', price: 17, spot: 'saffron' },
          { name: 'Negroni bianco', description: 'Gin, bianco vermouth, gentian, served up with a lemon twist', price: 16, spot: 'bianco' },
        ],
      },
      {
        title: 'Zero proof and late',
        items: [
          { name: 'Midnight amaro', description: 'After 10 pm · amaro over one large cube, orange peel', price: 15, spot: 'amaro' },
          { name: 'Golden hour', description: 'Verjus, honey, lemon, served up', price: 12, tags: ['0%'], spot: 'golden' },
          { name: 'Hearth tonic', description: 'Smoked rosemary, blood orange, tonic', price: 11, tags: ['0%'], spot: 'tonic' },
        ],
      },
    ],
  },
  {
    id: 'wine',
    label: 'Wine',
    headline: ['By the', 'glass.'],
    intro: 'Prices shown glass / bottle.',
    photo: 'wine-pour',
    photoCaption: 'Poured at the bar',
    sections: [
      {
        title: 'Sparkling',
        items: [
          { name: 'Champagne, brut', description: 'France · brioche, green apple', price: [24, 110] },
          { name: 'Prosecco superiore', description: 'Veneto · pear, white flowers', price: [14, 56] },
          { name: 'Sparkling rosé', description: 'Spain · strawberry, chalk', price: [15, 60] },
        ],
      },
      {
        title: 'White and rosé',
        items: [
          { name: 'Vermentino', description: 'Sardinia · salt air, lemon pith', price: [15, 60] },
          { name: 'Assyrtiko', description: 'Santorini · flint, citrus', price: [17, 68] },
          { name: 'Grenache rosé', description: 'Provence · peach, herbs', price: [14, 56] },
        ],
      },
      {
        title: 'Red',
        items: [
          { name: 'Sangiovese', description: 'Tuscany · cherry, leather', price: [16, 64] },
          { name: 'Nebbiolo', description: 'Piedmont · rose, tar, firm tannin', price: [21, 84] },
          { name: 'Xinomavro', description: 'Naoussa · tomato leaf, red fruit', price: [16, 64] },
        ],
      },
    ],
  },
  {
    id: 'dessert',
    label: 'Dessert',
    headline: ['Something', 'sweet.'],
    photo: 'dessert-spread',
    photoCaption: 'Something sweet',
    sections: [
      {
        title: 'Sweet',
        items: [
          { name: 'Burnt honey semifreddo', description: 'Toasted almond, sea salt', price: 12, tags: ['V', 'GF'] },
          { name: 'Olive oil cake', description: 'Blood orange, crème fraîche', price: 11, tags: ['V'] },
          { name: 'Ember-roasted figs', description: 'Mascarpone, saba', price: 12, tags: ['V', 'GF'] },
        ],
      },
      {
        title: 'After',
        items: [
          { name: 'Affogato', description: 'Vanilla gelato, espresso', price: 9, tags: ['V', 'GF'] },
          { name: 'Amaro, by the pour', description: 'Ask for tonight’s list', price: 'from 12' },
          { name: 'Dessert wine', description: 'Sweet white, honey and apricot', price: [14, 70] },
        ],
      },
      {
        title: 'To share',
        items: [
          { name: 'Chocolate, olive oil, salt', description: 'Dark ganache, grilled bread', price: 14, tags: ['VG'] },
          { name: 'Cheese from the cart', description: 'Three cheeses, honeycomb, fruit', price: 22, tags: ['V'] },
        ],
      },
    ],
  },
];

export const tagLabels: Record<Tag, string> = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten-free',
  '0%': 'Zero proof',
};
