/**
 * Split a numeric price into its integer (dollars) and decimal (cents) parts.
 *
 * @param {number|string} price
 * @returns {{ dollars: string, cents: string }}
 */
export function formatPrice(price) {
  const parts = Number(price || 0).toFixed(2).split('.');
  return { dollars: parts[0], cents: parts[1] };
}
