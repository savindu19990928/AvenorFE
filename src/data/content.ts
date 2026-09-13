export const BRAND_LOGO_URL = "/logo.png";


export const IMAGES = {
  hero: "/1f54e79c-3940-4b32-a10c-c43f8a67ab43.jpg",
  zevora: "/2e0ffc32-51b2-436d-8824-59678a3e4241.jpg",

  gemora: "/0a29e336-0062-4446-8ebe-29205bfacc2f.jpg",

  machinery: "/9d516f53-c3cd-452e-88c5-ee40254b2abe.jpg",

  printing: "/377cafd1-033f-4ebd-baaf-75795e2048c2.jpg"

};

export const navLinks = [
{ label: 'Home', to: '/' },
{ label: 'About', to: '/about' },
{ label: 'Our Brands', to: '/brands' },
{ label: 'Gallery', to: '/gallery' },
{ label: 'Contact', to: '/contact' }];


export const credentials = [
{ title: 'Japanese machinery', detail: 'High-precision sewing lines' },
{ title: 'Premium cotton yarn', detail: 'Soft, breathable, durable' },
{ title: 'Italian printing inks', detail: 'Vibrant, long-lasting colour' }];


export const qualityCommitments = [
{
  icon: 'factory',
  title: 'Advanced Japanese Machinery',
  body: 'Our apparel is manufactured using high-precision Japanese sewing machines, ensuring superior stitching, consistency, and durability.'
},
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
  body: 'Direct-from-factory rates with transparent tiered pricing that improves as your order quantity grows.'
},
{
  icon: 'timer',
  title: 'Fast turnaround',
  body: 'Approved artwork moves straight into production, with express scheduling for event and campaign deadlines.'
}];


export const processSteps = [
{
  step: 'Inquiry & quotation',
  body: 'Share your quantity, fabric preference and artwork. You receive a detailed, itemised quotation.'
},
{
  step: 'Sampling & approval',
  body: 'We produce a pre-production sample so you can sign off on fabric, fit, colour and print placement.'
},
{
  step: 'Bulk production',
  body: 'Cutting, stitching and printing run on our Japanese lines with in-line quality checks at every stage.'
},
{
  step: 'Inspection & delivery',
  body: 'Every piece is inspected, folded, packed to your specification and dispatched on the agreed date.'
}];


export interface BrandInfo {
  slug: string;
  name: string;
  tagline: string;
  focus: string;
  image: string;
  summary: string;
  offerings: string[];
  bestFor: string[];
  reason: 'promo' | 'wholesale';
}

export const brands: BrandInfo[] = [
{
  slug: 'zevora',
  name: 'Zevora Apparel',
  tagline: 'Custom promotional apparel',
  focus: 'Businesses, events & teams',
  image: IMAGES.zevora,
  summary:
  'Zevora produces branded promotional clothing for corporate teams, campaigns, sports clubs and events. Artwork, fabric and finishing are matched to your brand, with quantities from a single department up to full campaign runs.',
  offerings: [
  'Round-neck and polo t-shirts',
  'Corporate uniforms and work shirts',
  'Event, campaign and sports team wear',
  'Screen printing, DTG and embroidery',
  'Custom labels, tags and packing'],

  bestFor: [
  'Company branding and staff uniforms',
  'Conferences, launches and exhibitions',
  'Sports meets and club kits',
  'School, university and society apparel'],

  reason: 'promo'
},
{
  slug: 'gemora',
  name: 'Gemora Apparel',
  tagline: 'Wholesale apparel supply',
  focus: 'Retail shops & distributors',
  image: IMAGES.gemora,
  summary:
  'Gemora supplies retail shops, boutiques and distributors with consistent, ready-to-sell stock. Repeat orders hold the same fabric, fit and shade, so your shelves stay predictable season after season.',
  offerings: [
  'Blank and pre-printed t-shirts in bulk',
  'Full size and colour range curves',
  'Consistent repeat-order production',
  'Retail-ready folding and poly-bagging',
  'Private label manufacturing for shops'],

  bestFor: [
  'Clothing retailers and boutiques',
  'Print shops needing blank stock',
  'Distributors and re-sellers',
  'Own-label retail collections'],

  reason: 'wholesale'
}];


export const vision = {
  title: 'Our Vision',
  body: 'To be the most trusted apparel manufacturing partner in the region — the name businesses, event organisers and retailers rely on when quality genuinely matters.'
};

export const mission = {
  title: 'Our Mission',
  body: 'To craft premium, custom apparel with precision and integrity: the finest cotton yarn, advanced machinery, honest pricing and delivery dates we keep, on every single order.'
};

export const values = [
{
  icon: 'shield',
  title: 'Quality without compromise',
  body: 'Quality is decided before production starts — in the yarn we buy, the machines we run and the inks we print with.'
},
{
  icon: 'handshake',
  title: 'Partnership over transactions',
  body: 'Most of our work is repeat work. We plan capacity around our clients so their next order is as smooth as the last.'
},
{
  icon: 'target',
  title: 'Accountability on dates',
  body: 'A promised delivery date is a commitment. Schedules are agreed honestly and then protected.'
}];


export const capabilities = [
{ label: 'Minimum order (promotional)', value: '50 pieces' },
{ label: 'Minimum order (wholesale)', value: '300 pieces' },
{ label: 'Standard lead time', value: '10 – 14 days' },
{ label: 'Express lead time', value: '5 – 7 days' }];


export const faqs = [
{
  question: 'What is the minimum order quantity?',
  answer:
  'Custom promotional orders through Zevora Apparel start at 50 pieces per design. Wholesale supply through Gemora Apparel starts at 300 pieces, with better tiered rates as quantity increases.'
},
{
  question: 'Can I see a sample before bulk production?',
  answer:
  'Yes. We produce a pre-production sample for approval on fabric, fit, colour and print placement before any bulk run begins.'
},
{
  question: 'What artwork files do you need?',
  answer:
  'Vector files (AI, EPS, PDF or SVG) give the sharpest result. We can also work from high-resolution PNG files and will advise if artwork needs to be redrawn.'
},
{
  question: 'How long does an order take?',
  answer:
  'Standard production is 10 to 14 days from sample approval. Express scheduling of 5 to 7 days is available for event and campaign deadlines.'
},
{
  question: 'Do you deliver outside the city?',
  answer:
  'Yes. We arrange island-wide dispatch, and we handle export documentation and freight coordination for overseas wholesale clients.'
}];


export const contactDetails = {
  companyName: 'Avenor Apparel (Pvt) Ltd',
  email: 'info@avenorapparel.lk',
  salesEmail: 'sales@avenorapparel.lk',
  phone: '+94 77 123 4567',
  phoneHref: 'tel:+94771234567',
  address: 'No. 124, Industrial Estate, Colombo, Sri Lanka',
  hours: [
  { days: 'Monday – Friday', time: '8.30 am – 5.30 pm' },
  { days: 'Saturday', time: '8.30 am – 1.00 pm' },
  { days: 'Sunday & public holidays', time: 'Closed' }]

};