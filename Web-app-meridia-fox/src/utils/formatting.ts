/**
 * Format a number with locale-aware thousands separators.
 * e.g. 12500 → "12,500"
 */
export function formatNumber(n: number, locale = 'en-US'): string {
  return n.toLocaleString(locale);
}

/**
 * Format an XLM amount to at most 4 significant decimal places.
 * e.g. 0.5 → "0.5000"
 */
export function formatXlm(amount: number | string): string {
  return parseFloat(String(amount)).toFixed(4);
}

/**
 * Shorten a Stellar public key or tx hash for display.
 * e.g. "GABC...XYZ"
 */
export function shortenAddress(address: string, chars = 6): string {
  if (!address || address.length <= chars * 2) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

/**
 * Format a UTC ISO date string into a readable local date.
 * e.g. "2026-06-12T10:00:00Z" → "Jun 12, 2026"
 */
export function formatDate(iso: string, locale = 'en-US'): string {
  return new Date(iso).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
