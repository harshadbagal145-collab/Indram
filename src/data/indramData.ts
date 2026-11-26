export interface CookieSKU {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  description: string;
  pairing: string;
  weight: string;
  shelfLife: string;
  accentBg: string;
  accentRing: string;
  cookieColor: string;
  badges: string[];
  b2bPopular?: boolean;
}

export const BRAND_CONTACT = {
  brandName: 'INDRAM',
  founders: 'Aman & Inder',
  city: 'Kota, Rajasthan',
  whatsappPrimary: '917627009304',
  whatsappSecondary: '918005914648',
  displayPhonePrimary: '+91 76270 09304',
  displayPhoneSecondary: '+91 80059 14648',
  igBrand: 'https://www.instagram.com/indram_official/',
  igFounders: 'https://www.instagram.com/founding__bros/',
};

export const TRUST_PILLS = [
  'No Palm Oil',
  '0g Trans Fat',
  'No Added Colour & Preservative',
  '100% Vegetarian',
  '4-Month Shelf Life',
  'Pan-India White-Label Dispatch',
];

export const COOKIE_SKUS: CookieSKU[] = [
  {
    id: 'osmania',
    name: 'Osmania Cookies',
    subtitle: 'Hyderabadi Style Chai Classic',
    tag: 'Signature Bestseller',
    description:
      'Milk and green cardamom infused biscuits baked to a delicate sweet-and-salty balance with 25% less sodium. Crafted for the first sip of evening chai.',
    pairing: 'Kadak Masala Chai / Irani Chai',
    weight: '200 g Jar',
    shelfLife: '4 Months (enjoy within 30 days once opened)',
    accentBg: 'from-[#FAF4E8] via-[#F4E6CE] to-[#EAD3B0]',
    accentRing: '#7A1414',
    cookieColor: '#D99B4E',
    badges: ['Milk & Cardamom Infused', '25% Less Sodium', 'Sweet & Salty Balance', 'No Palm Oil'],
    b2bPopular: true,
  },
  {
    id: 'desi-ghee-atta',
    name: 'Desi Ghee Atta Cookies',
    subtitle: 'Wholesome Heritage Roast',
    tag: 'Festive Favourite',
    description:
      'Slow-baked whole-wheat atta cookies enriched with aromatic desi ghee for a nostalgic, crumbly warmth that pairs effortlessly with morning milk or tea.',
    pairing: 'Adrak Chai & Warm Milk',
    weight: '200 g Jar',
    shelfLife: '4 Months',
    accentBg: 'from-[#FAF4E8] via-[#F2DFC2] to-[#E2C298]',
    accentRing: '#8B4513',
    cookieColor: '#B87638',
    badges: ['Pure Desi Ghee', 'Whole Wheat Atta', '0g Trans Fat', 'No Preservatives'],
    b2bPopular: true,
  },
  {
    id: 'almond',
    name: 'Almond Cookies',
    subtitle: 'Made for Bigger Orders',
    tag: 'High-Demand B2B',
    description:
      'Crisp, golden oblong butter cookies crowned with toasted almond slices. Engineered to hold crunch during long-distance retail and white-label transit.',
    pairing: 'Filter Coffee & Darjeeling Tea',
    weight: '200 g Jar / Bulk Trays',
    shelfLife: '4 Months',
    accentBg: 'from-[#FAF4E8] via-[#F6E9D5] to-[#E9D1AF]',
    accentRing: '#A57C24',
    cookieColor: '#C88D48',
    badges: ['Roasted Almonds', 'Transit-Safe Crunch', 'No Palm Oil', 'Custom Label Ready'],
    b2bPopular: true,
  },
  {
    id: 'nan-khatai',
    name: 'Nan Khatai',
    subtitle: 'Classic Indian Shortbread',
    tag: 'Heritage Melt',
    description:
      'Light, airy, crackle-topped traditional nan khatai with subtle cardamom notes that dissolves on the palate—a timeless staple for gifting and family jars.',
    pairing: 'Saffron Kahwa & Evening Chai',
    weight: '200 g Jar',
    shelfLife: '4 Months',
    accentBg: 'from-[#FDFBF7] via-[#F7ECDA] to-[#ECD7B9]',
    accentRing: '#B87333',
    cookieColor: '#E5BA73',
    badges: ['Melt-in-Mouth', 'Cardamom Notes', '0g Trans Fat', '100% Vegetarian'],
  },
  {
    id: 'kaju-jeera',
    name: 'Kaju Jeera Cookies',
    subtitle: 'Savory-Sweet Roasted Cumin',
    tag: 'Artisan Piped',
    description:
      'Delicately piped ridged shell cookies combining nutty cashew richness with fragrant roasted jeera—the crisp savory companion to sweet Indian tea.',
    pairing: 'Elaichi Chai & Black Tea',
    weight: '200 g Jar / White-Label',
    shelfLife: '4 Months',
    accentBg: 'from-[#FAF4E8] via-[#F3E5CE] to-[#E3CBAA]',
    accentRing: '#6B3E26',
    cookieColor: '#D1A054',
    badges: ['Roasted Jeera', 'Cashew Richness', 'No Added Colour', 'Zero Trans Fat'],
    b2bPopular: true,
  },
];

export const DISPATCH_MILESTONES = [
  {
    city: 'Kota, RJ',
    metric: 'HQ Kitchen',
    title: 'Small-Batch Craft at Scale',
    detail: 'Every cookie tray is baked, cooled, quality-checked, and jar-packed by our Kota team with zero palm oil.',
  },
  {
    city: 'Indore, MP',
    metric: '450 Jars',
    title: 'Single White-Label Order',
    detail: 'Hand-labeled, bronze-capped, bubble-wrapped, and carton-dispatched directly for a growing regional brand.',
  },
  {
    city: 'Visakhapatnam, AP',
    metric: '105 kg',
    title: 'Cross-Country Bulk Supply',
    detail: 'Long-haul bulk cookie shipment engineered for intact crunch from Rajasthan to the east coast.',
  },
  {
    city: 'Gujarat & Pan-India',
    metric: '92 kg+',
    title: 'Recurring Private-Label Batches',
    detail: 'Repeat wholesale & reseller partnerships powering festive hampers, cafés, and emerging D2C labels.',
  },
];

export const B2B_VARIETIES = [
  'Osmania Chai Classic',
  'Desi Ghee Atta',
  'Roasted Almond Cookies',
  'Kaju Jeera Piped',
  'Jam-Center Butter Swirl',
  'Rich Cocoa / Chocolate',
  'Pista & Seeded Biscuits',
];

export const LABEL_THEMES = [
  {
    id: 'heritage-cream',
    name: 'Heritage Cream',
    bg: 'bg-[#FAF4E8]',
    text: 'text-[#5C0A0A]',
    border: 'border-[#C89B3C]',
    accent: 'bg-[#7A1414] text-[#FAF4E8]',
  },
  {
    id: 'royal-maroon',
    name: 'Royal Maroon',
    bg: 'bg-[#5C0A0A]',
    text: 'text-[#FAF4E8]',
    border: 'border-[#DFBE6F]',
    accent: 'bg-[#C89B3C] text-[#2B1810]',
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    bg: 'bg-[#1D1310]',
    text: 'text-[#DFBE6F]',
    border: 'border-[#C89B3C]',
    accent: 'bg-[#DFBE6F] text-[#1D1310]',
  },
];

export const BTS_REELS = [
  {
    title: '92 kg White Label Order',
    subtitle: 'Bulk wholesale baking & carton packing',
    tag: 'B2B Dispatch',
    viewsMetric: '92 kg Batch',
    url: 'https://www.instagram.com/founding__bros/reel/DgKpjcvsX_w/',
  },
  {
    title: '450 Jars → Indore',
    subtitle: 'Labeling every bronze-lidded jar by hand',
    tag: 'White Label',
    viewsMetric: '450 Jars',
    url: 'https://www.instagram.com/founding__bros/reel/DfM6fR4Ildi/',
  },
  {
    title: '105 kg → Visakhapatnam',
    subtitle: 'Wall-to-wall filled jars ready to ship',
    tag: 'Pinned Hit',
    viewsMetric: '336+ Likes',
    url: 'https://www.instagram.com/founding__bros/reel/Deb4aUzo5pu/',
  },
  {
    title: 'Fresh Piping & Oven Trays',
    subtitle: 'Behind the scenes in our Kota bakery',
    tag: 'Founder BTS',
    viewsMetric: 'Daily Bake',
    url: 'https://www.instagram.com/founding__bros/reel/DgIC6ZxoidZ/',
  },
];
