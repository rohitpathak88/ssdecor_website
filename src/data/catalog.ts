import heroLivingImg from '../assets/images/hero_fluted_living_1794744501869.jpg';
import wpcPanelImg from '../assets/images/panel_wpc_walnut_1794744503288.jpg';
import charcoalLouverImg from '../assets/images/panel_charcoal_louver_1794744504607.jpg';
import uvMarbleImg from '../assets/images/panel_uv_marble_1794744505281.jpg';

export type PanelCategory = 'all' | 'wpc' | 'charcoal' | 'uv-marble' | 'pvc';

export interface PanelProduct {
  id: string;
  name: string;
  category: Exclude<PanelCategory, 'all'>;
  categoryLabel: string;
  dimensions: string;
  thickness: string;
  coverageSqFt: number;
  priceRange: string;
  finishes: string[];
  summary: string;
  idealFor: string;
  image: string;
  featured?: boolean;
}

export interface ApplicationItem {
  number: string;
  title: string;
  description: string;
  materialNote: string;
}

export const SHOWROOM_INFO = {
  brand: 'SS DECOR',
  tagline: 'Fluted Panels & Architectural Wall Finishes',
  addressLine1: 'Shop No. 02, House No. 114, Hapur Road',
  addressLine2: 'Opposite Navyug Market, Gopal Nagar',
  cityStatePin: 'Mukund Nagar, Patel Nagar, Ghaziabad, UP 201001',
  hours: 'Open Daily · 10:00 AM – 8:30 PM',
  phoneDisplay: '+91 85870 98675',
  phoneHref: 'tel:+918587098675',
  whatsappBaseUrl: 'https://wa.me/918587098675',
  instagramHandle: '@ssdecor2024',
  instagramUrl: 'https://www.instagram.com/ssdecor2024?fqnt=eWFtY2Y3a21kcmk1',
  googleMapsShareUrl: 'https://share.google/mS3M83l0CZipbVaTy',
  serviceAreas: [
    'Navyug Market & Patel Nagar',
    'Raj Nagar Extension',
    'Indirapuram',
    'Vaishali & Vasundhara',
    'Kavi Nagar',
    'Crossings Republik',
  ],
};

export const HERO_IMAGE = heroLivingImg;

export const KEY_SPECIFICATIONS = [
  {
    value: '2,900 mm',
    label: 'Full-Height Louvers',
    detail: '9.5 ft seamless floor-to-ceiling span with zero horizontal joints',
  },
  {
    value: '100%',
    label: 'Termite & Moisture Proof',
    detail: 'High-density WPC & polymer cores built for North Indian climates',
  },
  {
    value: '45+',
    label: 'Showroom Finishes',
    detail: 'Natural teak, smoked walnut, matte charcoal, stone & metallic trims',
  },
  {
    value: '24–48 hr',
    label: 'Local Turnaround',
    detail: 'Same-day stock dispatch from Hapur Road with clean installation',
  },
];

export const PANEL_CATEGORIES: { id: PanelCategory; label: string }[] = [
  { id: 'all', label: 'All Collections' },
  { id: 'wpc', label: 'WPC Fluted' },
  { id: 'charcoal', label: 'Charcoal Louvers' },
  { id: 'uv-marble', label: 'UV Marble' },
  { id: 'pvc', label: 'PVC Wall Panels' },
];

export const PANEL_PRODUCTS: PanelProduct[] = [
  {
    id: 'wpc-deep-rib',
    name: 'Architectural WPC Fluted Series',
    category: 'wpc',
    categoryLabel: 'WPC Fluted',
    dimensions: '160 × 2,900 mm',
    thickness: '24 mm',
    coverageSqFt: 4.95,
    priceRange: '₹135 – ₹195 / sq. ft.',
    finishes: ['Burmese Teak', 'Roasted Walnut', 'Nordic Oak', 'Smoked Ash'],
    summary:
      'Extruded wood-plastic composite flutes with crisp shadow geometry, tongue-and-groove concealed locking, and acoustic dampening.',
    idealFor: 'Living room TV units, double-height foyers & master bedroom headboards',
    image: wpcPanelImg,
    featured: true,
  },
  {
    id: 'charcoal-metallic-louver',
    name: 'Matte Charcoal & Bronze Louvers',
    category: 'charcoal',
    categoryLabel: 'Charcoal Louvers',
    dimensions: '122 × 2,440 mm',
    thickness: '12 mm',
    coverageSqFt: 3.2,
    priceRange: '₹160 – ₹240 / sq. ft.',
    finishes: ['Obsidian Matte', 'Brushed Bronze Inlay', 'Graphite Slate'],
    summary:
      'High-definition polystyrene charcoal sheets engineered for sharp architectural contrast and effortless dry-cloth maintenance.',
    idealFor: 'Executive cabins, reception backdrops & bar consoles',
    image: charcoalLouverImg,
  },
  {
    id: 'uv-carrara-sheet',
    name: 'High-Gloss UV Marble Sheets',
    category: 'uv-marble',
    categoryLabel: 'UV Marble',
    dimensions: '1,220 × 2,440 mm',
    thickness: '3.2 mm',
    coverageSqFt: 32,
    priceRange: '₹95 – ₹145 / sq. ft.',
    finishes: ['Bookmatched Carrara', 'Statuario Gold Vein', 'Nero Marquina'],
    summary:
      'UV-cured stone-vein panels designed to pair seamlessly between vertical timber flutes without wet masonry or grout.',
    idealFor: 'Feature walls, washroom dry zones, lobbies & kitchen backsplashes',
    image: uvMarbleImg,
  },
  {
    id: 'pvc-quick-clad',
    name: 'Moisture-Guard PVC Wall Panels',
    category: 'pvc',
    categoryLabel: 'PVC Wall Panels',
    dimensions: '250 × 2,900 mm',
    thickness: '8 mm',
    coverageSqFt: 7.8,
    priceRange: '₹75 – ₹115 / sq. ft.',
    finishes: ['Warm Linen', 'Light Travertine', 'Satin Grey', 'Fine Oak'],
    summary:
      'Lightweight, washable interlocking PVC panels that cover damp or uneven plastered walls cleanly within a single afternoon.',
    idealFor: 'Bedrooms, false ceilings, corridors & commercial showrooms',
    image: heroLivingImg,
  },
];

export const APPLICATIONS: ApplicationItem[] = [
  {
    number: '01.',
    title: 'TV Media & Living Room Feature Walls',
    description:
      'Pair 24 mm deep-rib WPC flutes with a central UV marble slab and concealed warm LED strip channels for a clutter-free media elevation.',
    materialNote: 'Recommended: WPC Fluted + UV Marble',
  },
  {
    number: '02.',
    title: 'Master Bedroom Headboard Panelling',
    description:
      'Soft-touch matte oak and teak louvers extend behind bedside sconces, replacing heavy upholstered frames with wipe-clean durability.',
    materialNote: 'Recommended: 160 mm WPC Fluted',
  },
  {
    number: '03.',
    title: 'Office Receptions & Retail Showrooms',
    description:
      'Charcoal louvers with brushed bronze ribs establish immediate architectural authority across clinics, studios, and corporate lobbies in Ghaziabad.',
    materialNote: 'Recommended: Charcoal Louvers',
  },
  {
    number: '04.',
    title: 'Damp Wall Remediation & Ceilings',
    description:
      'Installed over aluminium or GI channels, moisture-proof PVC and WPC panels create ventilated air gaps that stay spotless year-round.',
    materialNote: 'Recommended: Moisture-Guard PVC / WPC',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: 'What is the price of WPC fluted panels in Ghaziabad at SS DECOR?',
    answer:
      'WPC fluted panels at SS DECOR start from ₹135 to ₹195 per sq. ft. depending on flute depth and wood-grain finish, while PVC wall panels start at ₹75 per sq. ft. and charcoal louvers range from ₹160 to ₹240 per sq. ft.',
  },
  {
    question: 'Are WPC fluted panels and PVC louvers waterproof and termite-proof?',
    answer:
      'Yes. Both WPC (Wood Plastic Composite) fluted panels and interlocking PVC wall panels stocked at SS DECOR are 100% termite-proof, moisture-resistant, and suited for humid or damp walls across Ghaziabad and NCR.',
  },
  {
    question: 'Which areas in Ghaziabad does SS DECOR cover for delivery and installation?',
    answer:
      'We supply and install fluted panels, UV marble sheets, and charcoal louvers across Gopal Nagar, Navyug Market, Patel Nagar, Kavi Nagar, Raj Nagar Extension, Indirapuram, Vaishali, Vasundhara, and Crossings Republik within 24 to 48 hours.',
  },
  {
    question: 'Where is the SS DECOR showroom located and how can I book a site measurement?',
    answer:
      'Our showroom is at Shop No. 02, House No. 114, Hapur Road, Opposite Navyug Market, Gopal Nagar, Ghaziabad, UP 201001. Open daily from 10:00 AM to 8:30 PM. Call or WhatsApp +91 85870 98675 to schedule a free site measurement.',
  },
];
