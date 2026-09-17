export interface StoryPhoto {
  id: number;
  photo: string;
  description: string | null;
  order_number: number;
}

export interface Story {
  id: number;
  title: string;
  story_order: number;
  description: string | null;
  photos: StoryPhoto[];
}

export type ContactReason = 'promo' | 'wholesale' | 'other';

export interface ContactPayload {
  customer_name: string;
  company_name?: string;
  reason: ContactReason;
  email: string;
  mobile_number: string;
}

export interface ContactResponse extends ContactPayload {
  id: number;
  created_at: string;
}

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

/** GET /api/faq2/ */
export interface Faq {
  id: number;
  question: string;
  answer: string;
  order: number;
}

/** GET /api/directors/ */
export interface Director {
  id: number;
  name: string;
  role: string;
  email: string | null;
  contact_number: string | null;
  photo: string | null;
}

/** GET /api/reviews2/ — note the API returns `Description` with a capital D. */
export interface Review {
  id: number;
  name: string;
  rate: number;
  Description: string | null;
  brand: string | null;
}