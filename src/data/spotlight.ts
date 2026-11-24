// Drink cutouts for the Cocktails tab spotlight.
// Each shape is traced by hand on src/assets/photos/lounge-cocktails.jpg (1536 × 2048 px),
// in that photo's own pixel coordinates. If you replace the photo, retrace these shapes
// (any SVG path works; several shapes per drink are combined).
import type { SpotKey } from './menu';

export const spotPhoto = { width: 1536, height: 2048 };

export const spots: Record<SpotKey, { label: string; shapes: string[] }> = {
  rose: {
    label: 'Black rose sour',
    shapes: [
      // coupe bowl, stem and foot
      'M228,1128 C228,1088 630,1088 630,1128 L624,1222 C612,1302 522,1334 466,1346 L460,1420 L446,1562 C526,1574 596,1598 596,1640 C596,1700 280,1700 280,1640 C280,1598 352,1574 414,1562 L400,1420 L394,1346 C330,1334 244,1302 234,1222 Z',
    ],
  },
  martini: {
    label: 'Dirty olive martini',
    shapes: [
      'M518,994 C518,958 866,958 866,994 C862,1102 764,1188 708,1204 L702,1520 C784,1530 846,1546 846,1568 C846,1612 550,1612 550,1568 C550,1546 608,1530 662,1520 L666,1204 C608,1188 522,1102 518,994 Z',
      // olives
      'M528,985 a62,74 0 1,0 124,0 a62,74 0 1,0 -124,0 Z',
      // pick and its ring
      'M444,872 a30,30 0 1,0 60,0 a30,30 0 1,0 -60,0 Z',
      'M462,888 L488,874 L614,1006 L590,1020 Z',
    ],
  },
  violet: {
    label: 'Violet highball',
    shapes: [
      'M834,948 C834,930 1076,930 1076,948 L1068,1524 C1068,1546 842,1546 842,1524 Z',
      // mint sprig
      'M846,898 C860,820 930,786 990,792 C1060,800 1108,850 1100,912 C1092,968 1000,990 960,986 C900,982 840,960 846,898 Z',
    ],
  },
  boulevardier: {
    label: 'Ember boulevardier',
    shapes: [
      'M1004,1272 C1004,1248 1336,1248 1336,1272 L1316,1648 C1316,1672 1026,1672 1026,1648 Z',
      // orange twist
      'M1250,1262 C1266,1226 1338,1222 1372,1258 C1404,1296 1400,1372 1372,1402 C1344,1420 1318,1394 1312,1360 Z',
    ],
  },
};
