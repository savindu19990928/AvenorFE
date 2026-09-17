import type { Story } from '../types/api';
import { IMAGES } from './content';

/**
 * Sample gallery content shown ONLY when the gallery service cannot be
 * reached. If the service responds successfully with no stories, the real
 * empty state is shown instead.
 */
export const fallbackStories: Story[] = [
{
  id: -1,
  title: 'Custom promotional apparel',
  story_order: 1,
  description:
  'Branded T-shirts and team wear produced through Zevora Apparel for businesses, events and organisations.',
  photos: [
  {
    id: -101,
    photo: IMAGES.zevora,
    description: 'Custom printed promotional T-shirts laid out after finishing',
    order_number: 1
  },
  {
    id: -102,
    photo: IMAGES.teamwear,
    description: 'Matching event team T-shirts prepared for dispatch',
    order_number: 2
  },
  {
    id: -103,
    photo: IMAGES.printing,
    description: 'Screen printing in progress with premium Italian inks',
    order_number: 3
  },
  {
    id: -104,
    photo: IMAGES.embroidery,
    description: 'Embroidered emblem stitched onto a cotton polo shirt',
    order_number: 4
  },
  {
    id: -105,
    photo: IMAGES.mahsa,
    description: 'Affordable promotional T-shirts produced under Mahsa.Ts',
    order_number: 5
  }]

},
{
  id: -2,
  title: 'Retail collections & supply',
  story_order: 2,
  description:
  'Ready-to-market clothing produced through Gemora Clothing for shops, boutiques and distributors.',
  photos: [
  {
    id: -201,
    photo: IMAGES.gemora,
    description: 'A coordinated retail collection on the rail',
    order_number: 1
  },
  {
    id: -202,
    photo: IMAGES.warehouse,
    description: 'Bulk stock organised and ready for distribution',
    order_number: 2
  },
  {
    id: -203,
    photo: IMAGES.packing,
    description: 'Finished garments inspected and packed',
    order_number: 3
  },
  {
    id: -204,
    photo: IMAGES.stitching,
    description: 'Precision stitching on a cotton garment hem',
    order_number: 4
  },
  {
    id: -205,
    photo: IMAGES.hero,
    description: 'Finished cotton garments in our studio',
    order_number: 5
  }]

}];