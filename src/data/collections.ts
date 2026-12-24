export type SuiteCategory = 'All Suites' | 'High Diamonds' | '22K Gold' | 'Royal Polki' | 'Rare Gemstones';

export interface JewelleryCreation {
  id: string;
  catalogNo: string;
  name: string;
  collection: Exclude<SuiteCategory, 'All Suites'>;
  subtitle: string;
  caratSpec: string;
  metal: string;
  origin: string;
  benchHours: string;
  image: string;
  story: string;
  aspects: string[];
  placeholder?: boolean;
}

export const MAISON_INFO = {
  name: 'Noor Atelier',
  tagline: 'Haute Joaillerie & High Diamond House',
  cities: [
    {
      city: 'Mumbai',
      district: 'Kala Ghoda Heritage Precinct',
      address: '14 Rope Walk Lane, Fort, Mumbai 400001',
      hours: 'Private Appointments · 11:00 AM – 7:30 PM',
    },
    {
      city: 'Jaipur',
      district: 'Johari Bazaar Polki Vault',
      address: 'Haveli No. 9, Haldiyon Ka Rasta, Jaipur 302003',
      hours: 'Archive Viewings · 11:30 AM – 7:00 PM',
    },
    {
      city: 'Geneva',
      district: 'Cabinet Privé',
      address: 'Rue du Rhône 42, 1204 Genève',
      hours: 'Collector Consultations Only',
    },
  ],
  phone: '+91 22 4092 8100',
  conciergeEmail: 'concierge@nooratelier.example',
};

export const HIGH_JEWELLERY_CREATIONS: JewelleryCreation[] = [
  {
    id: 'suraj-crescent-collar',
    catalogNo: 'Piece I — High Necklace',
    name: 'Surya Crescent Collar',
    collection: '22K Gold',
    subtitle: 'Hand-planished 22K yellow gold torque set with graduated pear-cut diamonds',
    caratSpec: '14.60 ct Total Pear Diamonds (D–E, VVS1)',
    metal: '22K Brushed Hallmarked Gold',
    origin: 'Hand-forged in Mumbai with Antwerp Pear Stones',
    benchHours: '410 Bench Hours',
    image: '/images/hero-necklace.jpg',
    story:
      'Hammered from a single bar of soft 22K bullion into an organic collar that rests cleanly against the collarbone, fitted with hand-burnished bezel collets cradling nine graduated pear-shaped diamonds.',
    aspects: ['Single-ingot gold forging', 'Flush burnished bezels', 'Concealed tongue clasp'],
    placeholder: true,
  },
  {
    id: 'nizam-emerald-solitaire',
    catalogNo: 'Piece II — Singular Solitaire',
    name: 'The Diwan Step Solitaire',
    collection: 'High Diamonds',
    subtitle: 'Hall-of-mirrors Type IIa emerald-cut diamond suspended in cathedral platinum and gold',
    caratSpec: '4.82 ct Type IIa Emerald Cut (D Color, IF)',
    metal: '950 Platinum Gallery, 18K Warm Gold Shank',
    origin: 'Cut in Antwerp, Mounted in Kala Ghoda',
    benchHours: '265 Bench Hours',
    image: '/images/ring-solitaire.jpg',
    story:
      'Selected for open, glassy hall-of-mirrors step reflections rather than splintered brilliance, the diamond floats between knife-edge platinum talons anchored onto an 18K yellow gold cathedral bridge.',
    aspects: ['Type IIa optical clarity', 'Knife-edge talon prongs', 'Hand-lapped comfort fit'],
    placeholder: true,
  },
  {
    id: 'gulmarg-polki-choker',
    catalogNo: 'Piece III — Royal Kundan',
    name: 'Gulmarg Polki & Emerald Collar',
    collection: 'Royal Polki',
    subtitle: 'Uncut Golconda-lineage table diamonds framed in 24K kundan foil and Panjshir emeralds',
    caratSpec: '22.40 ct Uncut Polki, 18.90 ct Carved Emeralds',
    metal: '22K Chassis, 24K Kundan Hyper-Purity Foil',
    origin: 'Set over six months in Johari Bazaar, Jaipur',
    benchHours: '680 Bench Hours',
    image: '/images/polki-choker.jpg',
    story:
      'Set without prongs using centuries-old lac core and hyper-pure 24K gold foil heated and burnished microscopically around each natural cleaved diamond, paired with trembling emerald drops and Basra-grade pearls.',
    aspects: ['Traditional lac & 24K kundan', 'Reverse Champlevé Meenakari', 'Articulated collar links'],
    placeholder: true,
  },
  {
    id: 'nilgiri-sapphire-drops',
    catalogNo: 'Piece IV — Earring Suite',
    name: 'Ceylon Sapphire Foliage Drops',
    collection: 'Rare Gemstones',
    subtitle: 'Unheated royal blue Sri Lankan pear sapphires below articulated marquise diamond leaves',
    caratSpec: '9.14 ct Pair Unheated Sapphires, 6.40 ct Marquise Diamonds',
    metal: '950 Hand-Articulated Platinum',
    origin: 'Sourced in Ratnapura, Articulated in Geneva',
    benchHours: '340 Bench Hours',
    image: '/images/sapphire-earrings.jpg',
    story:
      'Two sister pear-cut sapphires showing zero thermal treatment hang from a jointed cascade of fourteen matched marquise diamonds that sway silently at every turn of the head.',
    aspects: ['Zero-heat Ratnapura origin', 'Seven pivot micro-hinges', 'Featherweight omega clip balance'],
    placeholder: true,
  },
  {
    id: 'kundan-bench-commission',
    catalogNo: 'Piece V — Bespoke Study',
    name: 'Rajwada Bezel Heirloom Ring',
    collection: 'Royal Polki',
    subtitle: 'Free-form portrait-cut diamond encased inside a heavy tapered 22K sculptural bezel',
    caratSpec: '5.10 ct Portrait-Cut Flat Diamond',
    metal: '22K Hammered Gold Collet',
    origin: 'Bespoke Private Client Archive, Jaipur',
    benchHours: '190 Bench Hours',
    image: '/images/atelier-bench.jpg',
    story:
      'An intimate bespoke commission preserving an heirloom table-cut stone inside a protective thick gold wall, hand-engraved by steel burnishers at our walnut peg-bench.',
    aspects: ['Custom stone profile collar', 'Zero claw snag silhouette', 'Private archive hallmark'],
    placeholder: true,
  },
];

export const FLOWING_COLLECTION_BANDS = [
  {
    title: 'High Solitaires',
    subtitle: 'Type IIa D-Color Studies',
    image: '/images/ring-solitaire.jpg',
    category: 'High Diamonds' as SuiteCategory,
  },
  {
    title: 'Sculpted 22K Gold',
    subtitle: 'Single-Ingot Torques',
    image: '/images/hero-necklace.jpg',
    category: '22K Gold' as SuiteCategory,
  },
  {
    title: 'Royal Jadau Polki',
    subtitle: '24K Kundan & Emeralds',
    image: '/images/polki-choker.jpg',
    category: 'Royal Polki' as SuiteCategory,
  },
  {
    title: 'Rare Coloured Stones',
    subtitle: 'Ceylon & Panjshir Origins',
    image: '/images/sapphire-earrings.jpg',
    category: 'Rare Gemstones' as SuiteCategory,
  },
];
