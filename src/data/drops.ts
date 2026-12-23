import { assetUrl } from '../lib/files';

export type SlotId = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export const ORDER: SlotId[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const PROJECT_ORDER: SlotId[] = ['A1', 'A2', 'B1', 'B2'];

export interface SpecChip {
  k: string;
  v: string;
}

export interface DropTheme {
  stageBg: string;
  accent: string;
  accent2: string;
  ink: string;
}

export interface DropItem {
  id: SlotId;
  index: string;
  title: string;
  tagLabel: string;
  tagSub: string;
  tagBadge?: string;
  lcdLines: [string, string, string];
  cutout: string;
  preloadMedia: string[];
  kindLabel: string;
  subtitle: string;
  eyebrow: string;
  craft: string;
  strategy: string;
  chips: SpecChip[];
  theme: DropTheme;
  oneLiner: string;
  externalUrl?: string;
  externalLabel?: string;
  deckUrl?: string;
  deckLabel?: string;
}

export const DROPS: Record<SlotId, DropItem> = {
  A1: {
    id: 'A1',
    index: '01',
    title: 'fumbl.',
    tagLabel: 'A1 · fumbl.',
    tagSub: '3D D2C',
    lcdLines: ['A1 · fumbl.', 'BRAND + 3D WEB', 'CLICK TO DISPENSE'],
    cutout: assetUrl('/assets/vending/cutouts/slot-fumbl.png'),
    preloadMedia: [
      assetUrl('/assets/fumbl/ashtray-original.png'),
      assetUrl('/assets/fumbl/fumbl-logo.png'),
    ],
    kindLabel: 'CONCEPT BUILD · 2026',
    subtitle: 'Experimental D2C Object Studio',
    eyebrow: 'A1 · SOLO FOUNDER, DESIGNER & DEVELOPER · 2026',
    craft:
      'A homeware brand built around one overlooked object: the ashtray. I handled every layer of fumbl. myself, from the lowercase editorial wordmark and the cream and enamel red visual system to seven sculptural ceramic concepts, including a fried egg, a set of teeth and a pepperoni pizza. The brand lives on a custom 3D preorder website at fumbl.fr, built in React and Three.js, where visitors can rotate each piece in real time.',
    strategy:
      'The positioning moves fumbl. out of the smoking accessory aisle and into collectible design gifting for young urban buyers. Ceramic tooling and small batch production are capital intensive, so I launched the preorder site first to validate demand and build a waitlist before committing any money to manufacturing.',
    chips: [
      { k: 'ROLE', v: 'Solo Founder' },
      { k: 'STACK', v: 'React · Three.js · Netlify' },
      { k: 'OUTPUT', v: 'Brand Identity + 3D Website' },
      { k: 'STATUS', v: 'Live Preorder Prototype' },
    ],
    theme: {
      stageBg: '#F6F3E6',
      accent: '#890205',
      accent2: '#000000',
      ink: '#141517',
    },
    oneLiner:
      'Ironic ceramic homeware brand with seven sculptural objects and a live 3D preorder site at fumbl.fr.',
    externalUrl: 'https://fumbl.fr',
    externalLabel: 'Visit fumbl.fr',
  },
  A2: {
    id: 'A2',
    index: '02',
    title: 'The Yellow Tag',
    tagLabel: 'A2 · YELLOW TAG',
    tagSub: 'HARDWARE',
    lcdLines: ['A2 · YELLOW TAG', 'BRAND + HARDWARE', 'CLICK TO DISPENSE'],
    cutout: assetUrl('/assets/vending/cutouts/slot-yellow-tag.png'),
    preloadMedia: [
      assetUrl('/assets/yellow-tag/yt-tag.jpg'),
      assetUrl('/assets/yellow-tag/yt-morph-tag.jpg'),
      assetUrl('/assets/yellow-tag/yt-mascot-solo.jpg'),
    ],
    kindLabel: 'CONCEPT BUILD · 2026',
    subtitle: 'Satirical D2C Travel Hardware',
    eyebrow: 'A2 · BRAND STRATEGY, ART DIRECTION & 2.5D WEB · 2026',
    craft:
      'The Yellow Tag turns budget air travel frustration into deadpan luxury: an 8 oz solid brass luggage tag, a 100 ml TSA compliant ceramic vessel and a corrugated aluminium wallet. I art directed the studio product renders, a metro OOH campaign, an airport X-ray stunt and a weary banana mascot, then shipped a live 2.5D storefront with mouse tilt product views and a satirical checkout flow.',
    strategy:
      'Every piece retails at $45 against a target landed cost under $12, leaving roughly $33 of gross margin per unit and breakeven at around 1,500 units. The launch market is US budget flyers, a large audience united by a shared grievance. The products carry no airline names, logos or trademarks, so the satire stays legally clean and the brand can scale without licensing risk.',
    chips: [
      { k: 'RETAIL', v: '$45.00' },
      { k: 'TARGET LANDED COST', v: 'Under $12' },
      { k: 'BREAKEVEN', v: '1,500 Units' },
      { k: 'IP POSITION', v: 'Zero Carrier Logos' },
    ],
    theme: {
      stageBg: '#E5E7EB',
      accent: '#FFD100',
      accent2: '#141517',
      ink: '#141517',
    },
    oneLiner:
      'Satirical luxury travel hardware, a full campaign and a live 2.5D storefront, priced at $45 with a landed cost under $12.',
    externalUrl: 'https://kawlirudra-collab.github.io/THE-YELLOW-TAG/',
    externalLabel: 'Visit Live Store',
    deckUrl: assetUrl('/decks/yellow-tag-pitch-deck.pdf'),
    deckLabel: 'Open Pitch Deck (14 Slides)',
  },
  B1: {
    id: 'B1',
    index: '03',
    title: 'xenie',
    tagLabel: 'B1 · xenie',
    tagSub: 'APP + MATH',
    lcdLines: ['B1 · xenie', 'APP + UNIT ECON', 'CLICK TO DISPENSE'],
    cutout: assetUrl('/assets/vending/cutouts/slot-xenie.png'),
    preloadMedia: [
      assetUrl('/assets/xenie/xenie-hero.jpg'),
      assetUrl('/assets/xenie/xenie-phone-mockup.jpg'),
      assetUrl('/assets/xenie/xenie-app-icon.jpg'),
    ],
    kindLabel: 'VENTURE CASE STUDY · 2026',
    subtitle: 'Social Fashion Marketplace',
    eyebrow: 'B1 · PRODUCT STRATEGY, 3D IDENTITY & UNIT ECONOMICS · 2026',
    craft:
      'Most fashion apps default to sterile white grids, so I built xenie around tactile 3D vinyl, chrome, hot pink and acid lime. Alongside the brand identity, I designed the core mobile try-on feed: verified shoppers post short videos tagged with their height and the size they are wearing so buyers can judge real fit, share looks in one tap and track their commission directly inside the app.',
    strategy:
      'The core idea is that verified buyers make better reviewers than influencers. Anyone who purchases can post a try-on video with no follower minimum and earns a commission once the item clears the return window. The model launches asset light through affiliate links, then scales into a full marketplace with retail media revenue. Competitive analysis, EU compliance and open hypotheses are detailed in the 17 slide pitch deck.',
    chips: [
      { k: 'MODEL', v: 'Affiliate to Marketplace' },
      { k: 'BASE CONTRIBUTION', v: '€3.00 per €50 Order' },
      { k: 'CREATOR PAYOUT', v: 'Released After Returns Close' },
      { k: 'DELIVERABLE', v: '17 Slide Deck + 3D Brand Kit' },
    ],
    theme: {
      stageBg: '#0D0D0F',
      accent: '#B8FF00',
      accent2: '#FF3EA5',
      ink: '#F6F3E6',
    },
    oneLiner:
      'Social fashion marketplace where verified shoppers post try-on reviews, backed by a 3D identity and a working unit economics model.',
    deckUrl: assetUrl('/decks/xenie-pitch-deck.pdf'),
    deckLabel: 'Open Pitch Deck (17 Slides)',
  },
  B2: {
    id: 'B2',
    index: '04',
    title: 'Eneavor Tech Services',
    tagLabel: 'B2 · ENEAVOR',
    tagSub: 'B2B LIVE',
    lcdLines: ['B2 · ENEAVOR', 'B2B WEB · LIVE', 'CLICK TO DISPENSE'],
    cutout: assetUrl('/assets/vending/cutouts/slot-eneavor.png'),
    preloadMedia: [assetUrl('/assets/eneavor/eneavor-preview.png')],
    kindLabel: 'VERIFIED CLIENT WORK · FULL-TIME · 2025–26',
    subtitle: 'B2B Brand & Web Overhaul',
    eyebrow: 'B2 · BRAND & DESIGN CONSULTANT (FULL-TIME) · JUL 2025 – JAN 2026',
    craft:
      'For seven months I was the sole brand and web owner at Eneavor, a B2B tech and staffing firm in Mumbai. I designed and launched the live company website (eneavor.com), restructured the brand guidelines and produced the sales collateral the team pitches with, including logos, brochures and promotional banners.',
    strategy:
      "Most of Eneavor's new business originates on LinkedIn, so I translated the company's service positioning into clearer messaging and set up a consistent weekly outreach routine for the internal team. A full-time experience letter and recommendation, signed by the director, are available on request.",
    chips: [
      { k: 'TENURE', v: 'Jul 2025 – Jan 2026' },
      { k: 'TYPE', v: 'Full-Time (Verified)' },
      { k: 'LOCATION', v: 'Mumbai' },
      { k: 'LIVE SITE', v: 'eneavor.com' },
    ],
    theme: {
      stageBg: '#15263C',
      accent: '#F6F6F4',
      accent2: '#890205',
      ink: '#F6F6F4',
    },
    oneLiner:
      'Seven months as the full-time brand and web lead for a Mumbai B2B staffing firm. Live at eneavor.com.',
    externalUrl: 'https://eneavor.com/',
    externalLabel: 'Visit eneavor.com',
  },
  C1: {
    id: 'C1',
    index: '05',
    title: 'Career Dossier',
    tagLabel: 'C1 · DOSSIER',
    tagSub: 'EXPERIENCE',
    lcdLines: ['C1 · DOSSIER', 'EXPERIENCE + CV', 'CLICK TO DISPENSE'],
    cutout: assetUrl('/assets/vending/cutouts/slot-dossier.png'),
    preloadMedia: [],
    kindLabel: 'VERIFIED TRACK RECORD',
    subtitle: 'Experience, Education & Skills',
    eyebrow: 'C1 · EXPERIENCE & CREDENTIALS',
    craft: '',
    strategy: '',
    chips: [],
    theme: {
      stageBg: '#141517',
      accent: '#890205',
      accent2: '#F6F3E6',
      ink: '#F6F3E6',
    },
    oneLiner:
      'Full-time brand work in Mumbai, a marketing internship in Paris and a self-funded D2C store launched at 16.',
  },
  C2: {
    id: 'C2',
    index: '06',
    title: 'Hire Rudra',
    tagLabel: 'C2 · HIRE RUDRA',
    tagSub: 'IN STOCK',
    tagBadge: 'IN STOCK',
    lcdLines: ['C2 · HIRE RUDRA', 'ZERO NOTICE', 'CLICK TO DISPENSE'],
    cutout: assetUrl('/assets/vending/cutouts/slot-hire.png'),
    preloadMedia: [],
    kindLabel: 'AVAILABLE NOW',
    subtitle: 'Choose a Role, Take the CV',
    eyebrow: 'C2 · AVAILABLE IMMEDIATELY',
    craft: '',
    strategy: '',
    chips: [],
    theme: {
      stageBg: '#0D0D0F',
      accent: '#890205',
      accent2: '#F6F3E6',
      ink: '#F6F3E6',
    },
    oneLiner:
      'Zero notice period. Choose a role track and download the matching CV.',
  },
};

export interface FumblObject {
  num: string;
  title: string;
  src: string;
}

export const FUMBL_OBJECTS: FumblObject[] = [
  { num: '01', title: '01 · The Original', src: assetUrl('/assets/fumbl/ashtray-original.png') },
  { num: '02', title: '02 · Morning After', src: assetUrl('/assets/fumbl/ashtray-morning-after.png') },
  { num: '03', title: '03 · Chatterbox', src: assetUrl('/assets/fumbl/ashtray-chatterbox.png') },
  { num: '04', title: '04 · Pure Irony', src: assetUrl('/assets/fumbl/ashtray-irony.png') },
  { num: '05', title: '05 · Open Wide', src: assetUrl('/assets/fumbl/ashtray-mouth.png') },
  { num: '06', title: '06 · Pond Break', src: assetUrl('/assets/fumbl/ashtray-frog.png') },
  { num: '07', title: '07 · Friday Night', src: assetUrl('/assets/fumbl/ashtray-friday-night.png') },
];

export interface YellowTagProduct {
  id: string;
  label: string;
  studioSrc: string;
  morphSrc: string;
  caption: string;
  spec: string;
}

export const YELLOW_TAG_PRODUCTS: YellowTagProduct[] = [
  {
    id: 'tag',
    label: '01 Bare Fare Tag',
    studioSrc: assetUrl('/assets/yellow-tag/yt-tag.jpg'),
    morphSrc: assetUrl('/assets/yellow-tag/yt-morph-tag.jpg'),
    caption: 'The banana, travelling light',
    spec: '8 oz solid brass with a blank enamel face',
  },
  {
    id: 'vessel',
    label: '02 Personal Item Vessel',
    studioSrc: assetUrl('/assets/yellow-tag/yt-vessel.jpg'),
    morphSrc: assetUrl('/assets/yellow-tag/yt-morph-vessel.jpg'),
    caption: 'The banana, 100 ml at a time',
    spec: '100 ml TSA compliant ceramic vessel',
  },
  {
    id: 'wallet',
    label: '03 Zone 4 Wallet',
    studioSrc: assetUrl('/assets/yellow-tag/yt-wallet.jpg'),
    morphSrc: assetUrl('/assets/yellow-tag/yt-morph-wallet.jpg'),
    caption: 'The banana, boarding last',
    spec: 'Corrugated aluminium boarding pass wallet',
  },
];
