import type {
  ContactPayload,
  ContactResponse,
  Director,
  Faq,
  FieldErrors,
  Review,
  Story } from
'../types/api';

export const API_BASE_URL = 'https://admin.zevoracustom.lk';

export class ApiError extends Error {
  fieldErrors: FieldErrors;

  constructor(message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.fieldErrors = fieldErrors;
  }
}

function byOrder(a: number | undefined, b: number | undefined): number {
  return (a ?? 0) - (b ?? 0);
}

/** Shared GET helper: returns a list, or throws an ApiError with a readable message. */
async function getList<T>(
path: string,
label: string,
signal?: AbortSignal)
: Promise<T[]> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal
    });
  } catch (error) {
    if ((error as Error)?.name === 'AbortError') throw error;
    throw new ApiError(
      `We could not reach the ${label} service. Please check your connection and try again.`
    );
  }

  if (!response.ok) {
    throw new ApiError(`The ${label} could not be loaded (error ${response.status}).`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new ApiError(`The ${label} service returned an unexpected response.`);
  }

  return data as T[];
}

/** GET /api/stories2/ — gallery albums, each with up to 10 photos. */
export async function fetchStories(signal?: AbortSignal): Promise<Story[]> {
  const stories = await getList<Story>('/api/stories2/', 'gallery', signal);

  return stories.
  slice().
  sort((a, b) => byOrder(a.story_order, b.story_order)).
  map((story) => ({
    ...story,
    photos: (story.photos ?? []).
    slice().
    sort((a, b) => byOrder(a.order_number, b.order_number))
  })).
  filter((story) => story.photos.length > 0);
}

/** GET /api/faq2/ — active questions and answers. */
export async function fetchFaqs(signal?: AbortSignal): Promise<Faq[]> {
  const faqs = await getList<Faq>('/api/faq2/', 'questions', signal);
  return faqs.slice().sort((a, b) => byOrder(a.order, b.order));
}

/** GET /api/directors/ — directors and their contact details. */
export async function fetchDirectors(signal?: AbortSignal): Promise<Director[]> {
  return getList<Director>('/api/directors/', 'directors', signal);
}

/** GET /api/reviews2/ — Google reviews. */
export async function fetchReviews(signal?: AbortSignal): Promise<Review[]> {
  return getList<Review>('/api/reviews2/', 'reviews', signal);
}

const FIELD_KEYS: (keyof ContactPayload)[] = [
'customer_name',
'company_name',
'reason',
'email',
'mobile_number'];


function extractFieldErrors(body: unknown): FieldErrors {
  const errors: FieldErrors = {};
  if (!body || typeof body !== 'object') return errors;

  const record = body as Record<string, unknown>;
  FIELD_KEYS.forEach((key) => {
    const value = record[key];
    if (Array.isArray(value) && typeof value[0] === 'string') {
      errors[key] = value[0];
    } else if (typeof value === 'string') {
      errors[key] = value;
    }
  });

  return errors;
}

/** POST /api/contact2/ — quotation requests and general inquiries. */
export async function submitContactRequest(
payload: ContactPayload)
: Promise<ContactResponse> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/contact2/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new ApiError(
      'We could not submit your request. Please check your connection and try again.'
    );
  }

  if (response.status === 201 || response.ok) {
    return (await response.json()) as ContactResponse;
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  const fieldErrors = extractFieldErrors(body);
  const detail =
  body && typeof body === 'object' && typeof (body as Record<string, unknown>).detail === 'string' ?
  (body as Record<string, string>).detail as string :
  null;

  throw new ApiError(
    detail ?? (
    Object.keys(fieldErrors).length > 0 ?
    'Please review the highlighted fields and try again.' :
    `Your request could not be submitted (error ${response.status}).`),
    fieldErrors
  );
}