/**
 * Admin records use 'N/A' (or an empty value) when a detail is not published.
 * Returns the trimmed value only when it is genuinely publishable.
 */
export function publishableValue(value: string | null | undefined): string | null {
  const trimmed = value?.trim() ?? '';
  if (trimmed === '') return null;
  if (['n/a', 'na', 'none', '-'].includes(trimmed.toLowerCase())) return null;
  return trimmed;
}

/** Strips formatting from a phone number so it can be used in a tel: link. */
export function telHref(value: string): string {
  return `tel:${value.replace(/[^\d+]/g, '')}`;
}