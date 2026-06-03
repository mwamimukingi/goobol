/**
 * Central API endpoint configuration for the Goobol platform.
 * All backend URLs are defined here so they can be changed in one place.
 */

export const API_HOME = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/home_api.php';
export const API_AUTH = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/auth_api.php';
export const API_CHAT = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/chat_client_api.php';
export const API_INDEX = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/index.php';
export const API_ACHETEUR = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/acheteur_action_api.php';
export const API_VENDEUR = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/vendeur_pro_apii.php';
export const API_VENDEUR_PRO = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/vendeur_pro_api.php';
export const API_SUPERVISION = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/supervision_api.php';
export const API_ADMIN_VENDEURS = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/admin_vendeurs_api.php';
export const API_ADMIN_PRODUITS = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/admin_produits_api.php';
export const API_ADMIN = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/admin_api.php';
export const API_ADMIN_LITIGES = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/admin_litiges_api.php';
export const API_OWNER = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/owner_api.php';

/**
 * Thin wrapper around fetch that returns the parsed JSON response.
 * Falls back to the provided `fallback` callback on network/parse errors.
 *
 * @param {string} url
 * @param {RequestInit} [options]
 * @param {Function} [fallback] - Called on error; receives the error object.
 * @returns {Promise<any>}
 */
export async function fetchApi(url, options, fallback) {
  try {
    const res = await fetch(url, options);
    return await res.json();
  } catch (err) {
    if (fallback) return fallback(err);
    throw err;
  }
}
