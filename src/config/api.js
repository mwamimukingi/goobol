const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://mwami-mukingi-info-web-site.kesug.com/api_gloobol";

export const API_ENDPOINTS = {
  AUTH: `${API_BASE}/auth_api.php`,
  INDEX: `${API_BASE}/index.php`,
  ADMIN: `${API_BASE}/admin_api.php`,
  OWNER: `${API_BASE}/owner_api.php`,
  ADMIN_PRODUITS: `${API_BASE}/admin_produits_api.php`,
  ADMIN_VENDEURS: `${API_BASE}/admin_vendeurs_api.php`,
  ADMIN_LITIGES: `${API_BASE}/admin_litiges_api.php`,
  SUPERVISION: `${API_BASE}/supervision_api.php`,
  VENDEUR_PRO: `${API_BASE}/vendeur_pro_api.php`,
  VENDEUR_PRO_SUPPORT: `${API_BASE}/vendeur_pro_apii.php`,
  ACHETEUR_ACTION: `${API_BASE}/acheteur_action_api.php`,
  CHAT_CLIENT: `${API_BASE}/chat_client_api.php`,
  MON_COMPTE: `${API_BASE}/mon_compte_api.php`,
};

export default API_ENDPOINTS;
