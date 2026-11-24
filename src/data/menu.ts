// THE MENU. Edit this file to change what appears in the menu tabs.
// Sample dishes and prices for a fictional restaurant.
//
// Structure: tabs → sections → items.
//   price: a number (shown as-is), a string like 'MP' (market price), or a pair for glass / bottle wines.
//   tags:  any of 'V' (vegetarian), 'VG' (vegan), 'GF' (gluten-free), '0%' (zero proof).
//   note:  optional small line shown under the section title.

export type Tag = 'V' | 'VG' | 'GF' | '0%';

export type MenuItem = {
  name: string;
  description?: string;
  price: number | string | [number, number];
  tags?: Tag[];
};

export type MenuSection = { title: string; note?: string; late?: boolean; items: MenuItem[] };

export type MenuTab = {
  id: string;
  label: string;
  headline: [string, string]; // [bold words, italic accent word]
  intro?: string;
  photo: 'hearth-branzino' | 'cocktails' | 'couple-flutes' | 'crystal-cocktails';
  photoCaption: string;
  sections: MenuSection[];
};

export const menu: MenuTab[] = [
  {
    id: 'dinner',
    label: 'Dinner',
    headline: ["Tonight's", 'fire.'],
    photo: 'hearth-branzino',
    photoCaption: 'Whole branzino · oak fire',
    sections: [
      {
        title: 'To start',
        items: [
          { name: 'Hearth bread', description: 'Baked to order, cultured butter, smoked salt', price: 9, tags: ['V'] },
          { name: 'Charred octopus', description: 'Saffron aioli, blistered lemon', price: 24, tags: ['GF'] },
          { name: 'Crudo, citrus and chili', description: 'Day-boat fish, olive oil, sea salt', price: 21, tags: ['GF'] },
          { name: 'Ember-roasted beets', description: 'Labneh, pistachio dukkah', price: 16, tags: ['V', 'GF'] },
        ],
      },
      {
        title: 'From the oak fire',
        items: [
          { name: 'Whole branzino', description: 'Fennel, citrus, green olive', price: 38, tags: ['GF'] },
          { name: 'Lamb shoulder, slow oak', description: 'Pomegranate molasses, soft herbs', price: 44, tags: ['GF'] },
          { name: 'Pizza bianca', description: 'Stracciatella, lemon, hot honey', price: 22, tags: ['V'] },
          { name: 'Malachite gnocchi', description: 'Herb oil, brown butter, pecorino', price: 26, tags: ['V'] },
        ],
      },
      {
        title: 'Late · Fri–Sat',
        note: 'From 10 pm, at the bar',
        late: true,
        items: [
          { name: 'Fritto misto in a cone', description: 'Lemon, aioli', price: 16 },
          { name: 'Coal-blistered greens', description: 'Garlic, chili, lemon', price: 12, tags: ['VG', 'GF'] },
          { name: 'Saffron rice, crisp bottom', description: 'For two or more', price: 14, tags: ['VG', 'GF'] },
          { name: 'Market vegetables', description: 'Whatever the farm sends', price: 'MP', tags: ['V'] },
        ],
      },
    ],
  },
  {
    id: 'cocktails',
    label: 'Cocktails',
    headline: ["Tonight's", 'pour.'],
    photo: 'cocktails',
    photoCaption: 'Signatures · after 5 pm',
    sections: [
      {
        title: 'Signatures',
        items: [
          { name: 'Malachite gimlet', description: 'Gin, green chartreuse, lime, basil', price: 17 },
          { name: 'Ember old fashioned', description: 'Oak-smoked bourbon, demerara, orange', price: 18 },
          { name: 'Saffron sour', description: 'Mezcal, saffron honey, lemon, egg white', price: 17 },
        ],
      },
      {
        title: 'Classics, our way',
        items: [
          { name: 'Gold leaf martini', description: 'Gin or vodka, dry vermouth, olive brine', price: 19 },
          { name: 'Spritz rosso', description: 'Bitter red aperitivo, prosecco, blood orange', price: 15 },
          { name: 'Negroni bianco', description: 'Gin, bianco vermouth, gentian', price: 16 },
        ],
      },
      {
        title: 'Zero proof and late',
        items: [
          { name: 'Hearth tonic', description: 'Smoked rosemary, citrus, tonic', price: 11, tags: ['0%'] },
          { name: 'Garden spritz', description: 'Verjus, cucumber, mint, soda', price: 11, tags: ['0%'] },
          { name: 'Midnight amaro flight', description: 'After 10 pm · three pours, orange peel', price: 24 },
        ],
      },
    ],
  },
  {
    id: 'wine',
    label: 'Wine',
    headline: ['By the', 'glass.'],
    intro: 'Prices shown glass / bottle.',
    photo: 'couple-flutes',
    photoCaption: 'Champagne by the glass',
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
    photo: 'crystal-cocktails',
    photoCaption: 'The crystal at the bar',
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
