/**
 * Wrapper around fetch that validates the HTTP response status
 * and parses JSON, throwing descriptive errors on failure.
 *
 * @param {string} url - The request URL.
 * @param {RequestInit} [options] - Optional fetch options.
 * @returns {Promise<any>} Parsed JSON response body.
 */
export async function apiFetch(url, options = {}) {
  const res = await fetch(url, options);

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(
      `HTTP ${res.status}${text ? `: ${text.slice(0, 200)}` : ''}`
    );
  }

  return res.json();
}
