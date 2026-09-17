export interface GoogleReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  timeAgo: string;
}

/**
 * Placeholder Google Reviews. Replace with the reviews managed from the admin
 * panel once the reviews endpoint is available.
 */
export const googleReviews: GoogleReview[] = [
{
  id: 'r1',
  author: 'Dilshan Perera',
  role: 'Event organiser, Colombo',
  rating: 5,
  text: 'Ordered custom t-shirts for a 400-person corporate event. The print quality and finishing were excellent and everything arrived on the agreed date.',
  timeAgo: '2 weeks ago'
},
{
  id: 'r2',
  author: 'Nimasha Fernando',
  role: 'Boutique owner',
  rating: 5,
  text: 'We stock their collections in our shop and the fabric quality is consistent across every delivery. Repeat orders always match the first one.',
  timeAgo: '1 month ago'
},
{
  id: 'r3',
  author: 'Ruwan Jayasuriya',
  role: 'School sports coordinator',
  rating: 5,
  text: 'Great value for team shirts. They handled artwork changes patiently and the sizes were sorted exactly as we asked.',
  timeAgo: '2 months ago'
},
{
  id: 'r4',
  author: 'Amaya Silva',
  role: 'Marketing manager',
  rating: 4,
  text: 'Professional team and very responsive over WhatsApp. The sample we approved matched the bulk order closely.',
  timeAgo: '3 months ago'
}];


export const reviewSummary = {
  rating: 4.9,
  count: googleReviews.length
};