// Dish and drink cutouts for the menu spotlight.
// Each linked photo lists its pixel size; each drink names its photo and is traced by hand
// in that photo's own pixel coordinates. If you replace a photo, retrace its drinks
// (any SVG path works; several shapes per drink are combined).
//
// pan: for a photo wider than its frame. 0 shows the left edge, 0.5 the centre, 1 the right
// edge. The photo slides to the drink's pan value while it is highlighted.
import type { PhotoKey, SpotKey } from './menu';

export const spotPhotos: Partial<Record<PhotoKey, { width: number; height: number; wide?: boolean }>> = {
  'dinner-start': { width: 1536, height: 2048 },
  'dinner-fire': { width: 1536, height: 2048 },
  'dinner-late': { width: 1536, height: 2048 },
  'lounge-cocktails': { width: 1536, height: 2048 },
  'crystal-cocktails': { width: 1536, height: 2048 },
  cocktails: { width: 1024, height: 768, wide: true },
};

const oval = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`;

export const spots: Record<SpotKey, { photo: PhotoKey; pan?: number; shapes: string[] }> = {
  // Dinner · To start · dinner-start.jpg
  bread: {
    photo: 'dinner-start',
    shapes: [
      'M10,300 C40,180 220,120 390,130 L460,380 C560,340 680,420 692,560 C700,700 640,790 520,805 C380,815 200,805 120,770 C80,700 75,560 90,520 C20,500 0,420 10,300 Z',
      oval(530, 925, 182, 150), // cultured butter
    ],
  },
  octopus: { photo: 'dinner-start', shapes: [oval(1145, 688, 395, 318)] },
  crudo: { photo: 'dinner-start', shapes: [oval(370, 1425, 390, 335)] },
  beets: { photo: 'dinner-start', shapes: [oval(1150, 1385, 390, 375)] },

  // Dinner · From the oak fire · dinner-fire.jpg
  lamb: { photo: 'dinner-fire', shapes: [oval(440, 660, 445, 345), 'M700,420 L820,340 L870,370 L760,470 Z'] },
  pizza: { photo: 'dinner-fire', shapes: [oval(440, 1495, 465, 430)] },
  gnocchi: { photo: 'dinner-fire', shapes: [oval(1120, 995, 420, 360)] },

  // Dinner · Late · dinner-late.jpg
  fritto: {
    photo: 'dinner-late',
    shapes: [
      'M60,240 C60,210 110,205 140,230 L200,300 C300,280 560,420 630,560 L560,860 L580,1320 C580,1420 200,1460 200,1360 L240,940 L150,860 L80,560 Z',
      oval(175, 1460, 165, 110), // aioli
    ],
  },
  greens: { photo: 'dinner-late', shapes: [oval(1090, 1555, 425, 205), oval(1050, 1340, 250, 110)] },
  rice: { photo: 'dinner-late', shapes: [oval(1010, 900, 445, 220)] },

  // The crystal bar · lounge-cocktails.jpg
  rose: {
    photo: 'lounge-cocktails',
    shapes: [
      'M228,1128 C228,1088 630,1088 630,1128 L624,1222 C612,1302 522,1334 466,1346 L460,1420 L446,1562 C526,1574 596,1598 596,1640 C596,1700 280,1700 280,1640 C280,1598 352,1574 414,1562 L400,1420 L394,1346 C330,1334 244,1302 234,1222 Z',
    ],
  },
  martini: {
    photo: 'lounge-cocktails',
    shapes: [
      'M518,994 C518,958 866,958 866,994 C862,1102 764,1188 708,1204 L702,1520 C784,1530 846,1546 846,1568 C846,1612 550,1612 550,1568 C550,1546 608,1530 662,1520 L666,1204 C608,1188 522,1102 518,994 Z',
      'M528,985 a62,74 0 1,0 124,0 a62,74 0 1,0 -124,0 Z', // olives
      'M444,872 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0 Z', // pick ring
      'M462,888 L488,874 L614,1006 L590,1020 Z', // pick
    ],
  },
  violet: {
    photo: 'lounge-cocktails',
    shapes: [
      'M834,948 C834,930 1076,930 1076,948 L1068,1524 C1068,1546 842,1546 842,1524 Z',
      'M846,898 C860,820 930,786 990,792 C1060,800 1108,850 1100,912 C1092,968 1000,990 960,986 C900,982 840,960 846,898 Z', // mint
    ],
  },
  boulevardier: {
    photo: 'lounge-cocktails',
    shapes: [
      'M1004,1272 C1004,1248 1336,1248 1336,1272 L1316,1648 C1316,1672 1026,1672 1026,1648 Z',
      'M1250,1262 C1266,1226 1338,1222 1372,1258 C1404,1296 1400,1372 1372,1402 C1344,1420 1318,1394 1312,1360 Z', // orange twist
    ],
  },

  // Classics, our way · crystal-cocktails.jpg
  'old-fashioned': {
    photo: 'crystal-cocktails',
    shapes: [
      'M100,1150 C100,1105 500,1105 500,1150 L488,1600 C485,1650 140,1660 128,1610 Z',
      'M40,1320 C40,1220 150,1180 250,1235 L240,1260 C190,1270 160,1340 205,1465 C120,1470 40,1420 40,1320 Z', // orange peel
    ],
  },
  saffron: {
    photo: 'crystal-cocktails',
    shapes: [
      'M526,1040 C526,975 990,975 990,1040 L985,1180 C970,1260 870,1290 800,1300 L790,1420 L800,1590 C880,1600 925,1625 925,1650 C925,1705 605,1705 605,1650 C605,1625 650,1600 730,1590 L740,1420 L730,1300 C660,1290 548,1260 540,1180 Z',
    ],
  },
  bianco: {
    photo: 'crystal-cocktails',
    shapes: [
      'M1030,895 C1030,850 1440,850 1440,895 L1240,1195 L1232,1450 C1320,1460 1385,1490 1385,1520 C1385,1590 1068,1590 1068,1520 C1068,1490 1130,1460 1205,1450 L1198,1195 Z',
      'M1250,950 C1300,930 1380,910 1420,880 C1440,840 1460,820 1480,830 C1500,870 1495,960 1450,985 C1400,990 1300,975 1250,950 Z', // lemon twist
    ],
  },

  // Zero proof and late · cocktails.jpg (wider than the frame, so it pans)
  amaro: {
    photo: 'cocktails',
    pan: 0,
    shapes: [
      'M168,395 C168,378 366,378 366,395 L360,620 C358,645 182,645 178,620 Z',
      'M135,470 C130,400 175,365 225,375 L230,410 C200,410 175,440 170,515 C150,512 138,495 135,470 Z', // orange peel
    ],
  },
  golden: {
    photo: 'cocktails',
    pan: 0.5,
    shapes: [
      'M402,300 C402,282 624,282 624,300 L620,350 C610,400 560,422 525,428 L520,600 C565,605 600,615 600,628 C600,655 432,655 432,628 C432,615 465,605 508,600 L503,428 C468,422 412,400 405,350 Z',
      'M368,330 C380,290 430,275 462,300 L466,320 C440,312 410,318 380,345 Z', // lemon twist
    ],
  },
  tonic: {
    photo: 'cocktails',
    pan: 1,
    shapes: [
      'M668,170 C668,140 842,140 842,170 C846,280 830,370 760,392 L756,585 C800,590 832,600 832,612 C832,635 668,635 668,612 C668,600 700,590 742,585 L738,392 C680,370 662,280 668,170 Z',
      'M730,80 C745,40 775,25 800,60 C820,95 840,130 842,160 C820,200 800,205 780,190 C760,160 735,120 730,80 Z', // rosemary
    ],
  },
};
