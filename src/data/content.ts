export const BRAND_LOGO_URL = "/logo.png";


/** Zevora Custom brand logo. */
export const ZEVORA_LOGO_URL = "/logo1.png";


/** Gemora Clothing brand logo (white crown mark, for dark backdrops). */
export const GEMORA_LOGO_URL = "/ChatGPT_Image_Aug_11,_2026,_01_04_24_AM.png";


export const IMAGES = {
  hero: "/1f54e79c-3940-4b32-a10c-c43f8a67ab43.jpg",
  zevora: "/2e0ffc32-51b2-436d-8824-59678a3e4241.jpg",

  masha: "/930d3ba2-7f62-4dfe-adb9-3f3676bf3931.jpg",

  gemora: "/2dabacb4-8073-4bfb-a938-16d387d71b92.jpg",

  warehouse: "/0a29e336-0062-4446-8ebe-29205bfacc2f.jpg",

  printing: "/377cafd1-033f-4ebd-baaf-75795e2048c2.jpg",

  stitching: "/9d516f53-c3cd-452e-88c5-ee40254b2abe.jpg",

  embroidery: "/64cc799a-fa42-424f-8043-1bba3b1ebf41.jpg",

  teamwear: "/204a47f0-c4db-4e7b-8df8-1db40950746a.jpg",

  packing: "/b0c13436-b378-4897-8a29-69bfd33c9e12.jpg"

};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Our Brands', to: '/brands' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' }];


export const whoWeAre = [
  'Avenor Apparel (PVT) LTD is an apparel company built around quality, consistency and creating clothing for different needs. Through our three brands — Zevora Custom, Gemora Clothing and Masha.Ts — we bring together promotional apparel, custom T-shirts and ready-to-market fashion collections.',
  'Zevora Custom focuses on quality promotional and custom-made T-shirts for businesses, organisations, events, schools and teams. Masha.Ts offers a more accessible and budget-friendly option within the same category, making customised apparel available at competitive prices. Gemora Clothing focuses on developing clothing collections and supplying shops, boutiques and distributors with styles ready for the retail market.',
  'Across every brand, our focus remains simple: creating reliable, well-made apparel with attention to quality, finishing and consistency.'];


export const qualityCommitments = [
  {
    icon: 'layers',
    title: 'Premium Cotton Yarn',
    body: 'We use the finest quality cotton yarn to create garments that are soft, comfortable, and built to last.'
  },
  {
    icon: 'droplet',
    title: 'Italian Printing Inks',
    body: 'Our premium Italian inks produce vibrant, sharp, and long-lasting prints with excellent colour retention.'
  },
  {
    icon: 'scissors',
    title: 'Superior Craftsmanship',
    body: 'Every garment is carefully produced and thoroughly inspected to meet the highest quality standards.'
  },
  {
    icon: 'shield',
    title: 'Consistent Finishing',
    body: 'Stitching, sizing and shade are held to the same standard on every run, so a repeat order matches the first one.'
  },
  {
    icon: 'truck',
    title: 'Reliable Delivery',
    body: 'We are committed to delivering every order on time, without compromising on quality.'
  },
  {
    icon: 'headphones',
    title: 'Customer-First Service',
    body: 'From your first inquiry to final delivery, our team is dedicated to providing a smooth and professional experience.'
  }];


export const whyChooseUs = [
  {
    icon: 'shirt',
    title: 'High-quality fabric',
    body: 'Combed cotton and cotton blends selected for weight, feel and colour-fastness after repeated washes.'
  },
  {
    icon: 'pen',
    title: 'Premium printing',
    body: 'Screen, DTG and embroidery finishes using Italian inks for sharp detail on light and dark garments alike.'
  },
  {
    icon: 'wallet',
    title: 'Affordable pricing',
    body: 'Direct-from-factory rates, with Masha.Ts offering an even more budget-friendly route to quality promotional tees.'
  },
  {
    icon: 'timer',
    title: 'Fast turnaround',
    body: 'Approved artwork moves straight into production, with express scheduling for event and campaign deadlines.'
  }];


export interface BrandInfo {
  slug: string;
  name: string;
  tagline: string;
  focus: string;
  monogram: string;
  /** Set once the brand logo file is supplied. */
  logo: string | null;
  /** Public website for the brand, when it has its own. */
  website: string | null;
  /** Hostname shown as the link label. */
  websiteLabel: string | null;
  image: string;
  summary: string;
  offerings: string[];
  bestFor: string[];
  reason: 'promo' | 'wholesale';
}

export const brands: BrandInfo[] = [
  {
    slug: 'zevora',
    name: 'Zevora Custom',
    tagline: 'Promotional & custom-made T-shirts',
    focus: 'Businesses, organisations, events, schools & teams',
    monogram: 'Z',
    logo: ZEVORA_LOGO_URL,
    website: 'https://zevoracustom.lk',
    websiteLabel: 'zevoracustom.lk',
    image: IMAGES.zevora,
    summary:
      'Zevora Custom focuses on quality promotional and custom-made T-shirts for businesses, organisations, events, schools and teams, with an emphasis on quality, clean finishing and dependable production.',
    offerings: [
      'Custom-made round-neck and polo T-shirts',
      'Corporate and organisation apparel',
      'Event, campaign and sports team wear',
      'School and university apparel',
      'Screen printing, DTG and embroidery'],

    bestFor: [
      'Company branding and staff apparel',
      'Conferences, launches and exhibitions',
      'Sports meets and club kits',
      'Schools, universities and societies'],

    reason: 'promo'
  },
  {
    slug: 'masha',
    name: 'Masha.Ts',
    tagline: 'Affordable promotional T-shirts',
    focus: 'Quality customised apparel at competitive prices',
    monogram: 'M',
    logo: null,
    website: null,
    websiteLabel: null,
    image: IMAGES.masha,
    summary:
      'Masha.Ts offers a more accessible and budget-friendly option within the same category, making customised apparel available at competitive prices. You still get a quality promotional T-shirt — at a price that works for larger groups and tighter budgets.',
    offerings: [
      'Budget-friendly promotional T-shirts',
      'Competitive pricing on larger quantities',
      'Standard fabric and print options',
      'Simple, fast customisation',
      'Produced to the same finishing standard'],

    bestFor: [
      'Large groups on a fixed budget',
      'Giveaways and mass campaigns',
      'Volunteer and community events',
      'Clubs, societies and fundraisers'],

    reason: 'promo'
  },
  {
    slug: 'gemora',
    name: 'Gemora Clothing',
    tagline: 'Ready-to-market clothing collections',
    focus: 'Shops, boutiques & distributors',
    monogram: 'G',
    logo: GEMORA_LOGO_URL,
    website: null,
    websiteLabel: null,
    image: IMAGES.gemora,
    summary:
      'Gemora Clothing focuses on creating and launching our own clothing collections for the retail market. We work with shops, boutiques and distributors, providing collections that are ready to be introduced to customers.',
    offerings: [
      'Our own seasonal clothing collections',
      'Retail-ready styles for shops and boutiques',
      'Supply for distributors and re-sellers',
      'Consistent repeat production',
      'Retail-ready folding and packing'],

    bestFor: [
      'Clothing retailers and boutiques',
      'Distributors and re-sellers',
      'Shops launching a new range',
      'Own-label retail collections'],

    reason: 'wholesale'
  }];


export const brandsIntro =
  'Zevora Custom and Gemora Clothing represent two different sides of our apparel business, with Masha.Ts making customised apparel accessible at a more affordable price. Together they let us serve custom apparel needs and the growing retail fashion market.';

export const vision = {
  title: 'Our Vision',
  body: 'To build Avenor Apparel into a trusted Sri Lankan apparel brand with a strong presence in regional and international markets — taking quality apparel beyond our borders and becoming a recognised name in the global clothing industry.'
};

export const mission = {
  title: 'Our Mission',
  body: 'To create high-quality apparel through reliable production, thoughtful design and consistent attention to detail. Through Zevora Custom, Gemora Clothing and Masha.Ts, we aim to serve diverse apparel needs, build lasting partnerships with businesses and retailers, and continuously expand our capabilities to meet both local and international demand.'
};

export const values = [
  {
    icon: 'shield',
    title: 'Quality without compromise',
    body: 'Quality is decided before production starts — in the yarn we buy, the inks we print with and the way each garment is finished.'
  },
  {
    icon: 'handshake',
    title: 'Lasting partnerships',
    body: 'We build long-term relationships with businesses and retailers, planning our capacity so their next order runs as smoothly as the last.'
  },
  {
    icon: 'target',
    title: 'Consistency you can plan around',
    body: 'The same fabric, the same shade, the same finishing — order after order, so what you received last time is what arrives next time.'
  }];


export const capabilities = [
  { label: 'Brands under Avenor', value: 'Three' },
  { label: 'Standard lead time', value: '10 – 14 days' },
  { label: 'Express lead time', value: '5 – 7 days' },
  { label: 'Markets served', value: 'Local & export' }];


/**
 * The WhatsApp link is generated from `whatsappNumber` (digits only,
 * including country code).
 */
const whatsappNumber = '94713440147';

export const contactDetails = {
  companyName: 'Avenor Apparel (PVT) LTD',
  email: 'hello@avenorapparel.lk',
  phone: '+94 71 344 0147',
  phoneHref: 'tel:+94713440147',
  whatsappNumber,
  whatsappHref: `https://wa.me/${whatsappNumber}`,
  address: '16D Centre Road, Wadduwa, Sri Lanka',
  hours: [
    { days: 'Monday – Friday', time: '8.30 am – 5.30 pm' },
    { days: 'Saturday', time: '8.30 am – 1.00 pm' },
    { days: 'Sunday & public holidays', time: 'Closed' }]

};