import { assetUrl } from '../lib/files';

export const CONTACT = {
  name: 'Rudra Kawli',
  city: 'Mumbai, India',
  phoneDisplay: '+91 9766621226',
  phoneHref: 'tel:+919766621226',
  whatsappHref: 'https://wa.me/919766621226',
  email: 'rudrakawli06@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rudra-kawli-779181275/',
};

export interface ExperienceEntry {
  org: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  verifiedLetter?: boolean;
  type: 'work' | 'edu';
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    org: 'Kiddobee',
    role: 'Marketing Intern',
    location: 'Paris, France',
    period: 'Jun 2026 – Sep 2026',
    summary:
      'Ran organic social media for a Paris childcare brand with no paid budget, producing educational carousels, AI assisted short videos and all supporting visual assets.',
    verifiedLetter: true,
    type: 'work',
  },
  {
    org: 'Eneavor Tech Services',
    role: 'Brand & Design Consultant (Full-Time)',
    location: 'Mumbai',
    period: 'Jul 2025 – Jan 2026',
    summary:
      "Led the build and launch of eneavor.com, restructured the brand guidelines, designed logos, brochures and banners, and shaped the team's LinkedIn outreach.",
    verifiedLetter: true,
    type: 'work',
  },
  {
    org: 'Glistenix',
    role: 'Founder (Self-Funded D2C)',
    location: 'Mumbai',
    period: 'Jun 2023 – Aug 2025',
    summary:
      'Launched a D2C jewellery store on Shopify at 16 with no outside capital. Owned vendor sourcing, store UX, customer operations and early Meta Ads testing, and took the business to breakeven.',
    type: 'work',
  },
];

export const EDUCATION: ExperienceEntry[] = [
  {
    org: 'ISC Paris Business School',
    role: "Bachelor's in Management, Digital Marketing & Communication",
    location: 'Paris, France',
    period: 'Mar 2026 – Dec 2026',
    summary:
      'Completed coursework through the third semester. Currently on an academic break and available to join full-time immediately, in Mumbai or remote.',
    type: 'edu',
  },
  {
    org: 'Mithibai College & Notre Dame School',
    role: 'HSC (12th Grade), 2022 – 2024 · SSC (10th Grade), 83%',
    location: 'Mumbai',
    period: '2022 – 2024',
    summary: '',
    type: 'edu',
  },
];

export interface CapabilityGroup {
  group: string;
  items: string[];
}

export const CAPABILITIES: CapabilityGroup[] = [
  {
    group: 'Brand & Strategy',
    items: [
      'Brand Identity Systems',
      'Positioning & Naming',
      'Go To Market Strategy',
      'Competitive Analysis',
      'Pitch Decks',
    ],
  },
  {
    group: 'Interactive Web & Prototyping',
    items: ['React / Vite', 'Three.js / WebGL', 'Shopify', 'Figma Prototyping', 'Netlify / GitHub Pages'],
  },
  {
    group: 'E-Commerce & Marketing',
    items: [
      'D2C Launch Operations',
      'Meta Ads',
      'Organic Social Content',
      'LinkedIn B2B Outreach',
      'Unit Economics & Pricing',
    ],
  },
  {
    group: 'AI Creative Workflows',
    items: [
      'AI Product Visualisation',
      'AI Assisted Video',
      'AI Art Direction',
    ],
  },
];

export const LANGUAGES = 'English (Native / Bilingual) · Hindi · Marathi · French (A2)';

export type CvTrackId = 'founders' | 'creative' | 'marketing';

export interface CvTrack {
  id: CvTrackId;
  shortLabel: string;
  receiptLabel: string;
  buttonLabel: string;
  url: string;
  filename: string;
}

export const CV_TRACKS: CvTrack[] = [
  {
    id: 'founders',
    shortLabel: "Founder's Office",
    receiptLabel: "Founder's Office",
    buttonLabel: "Download Founder's Office CV",
    url: assetUrl('/cv/Rudra-Kawli-Founders-Office-CV.pdf'),
    filename: 'Rudra-Kawli-Founders-Office-CV.pdf',
  },
  {
    id: 'creative',
    shortLabel: 'Creative Tech / Brand',
    receiptLabel: 'Creative Tech / Brand',
    buttonLabel: 'Download Creative Tech CV',
    url: assetUrl('/cv/Rudra-Kawli-Creative-Tech-CV.pdf'),
    filename: 'Rudra-Kawli-Creative-Tech-CV.pdf',
  },
  {
    id: 'marketing',
    shortLabel: 'Brand Marketing',
    receiptLabel: 'Brand Marketing',
    buttonLabel: 'Download Brand Marketing CV',
    url: assetUrl('/cv/Rudra-Kawli-Marketing-Associate-CV.pdf'),
    filename: 'Rudra-Kawli-Marketing-Associate-CV.pdf',
  },
];
