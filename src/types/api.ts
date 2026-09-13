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