import type {
  ContactPayload,
  ContactResponse,
  FieldErrors,
  Story } from
'../types/api';

export const API_BASE_URL = 'https://admin.avenorapparel.lk';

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

/** GET /api/stories/ — gallery albums, each with up to 10 photos. */
export async function fetchStories(signal?: AbortSignal): Promise<Story[]> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/stories/`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal
    });
  } catch (error) {
    if ((error as Error)?.name === 'AbortError') throw error;
    throw new ApiError(
      'We could not reach the gallery service. Please check your connection and try again.'
    );
  }

  if (!response.ok) {
    throw new ApiError(`The gallery could not be loaded (error ${response.status}).`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new ApiError('The gallery service returned an unexpected response.');
  }

  return (data as Story[]).
  slice().
  sort((a, b) => byOrder(a.story_order, b.story_order)).
  map((story) => ({
    ...story,
    photos: (story.photos ?? []).
    slice().
    sort((a, b) => byOrder(a.order_number, b.order_number))
  }));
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

/** POST /api/contact/ — quotation requests and general inquiries. */
export async function submitContactRequest(
payload: ContactPayload)
: Promise<ContactResponse> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/contact/`, {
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