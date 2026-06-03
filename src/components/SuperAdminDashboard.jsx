import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, Users, Store, Activity, DollarSign, 
  Settings, LogOut, CheckCircle2, XCircle, Lock, 
  Search, TrendingUp, AlertTriangle, Palette, 
  Percent, Database
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function SuperAdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [themeColor, setThemeColor] = useState('blue');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Configuration API
  const ADMIN_API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/admin_api.php';

  // États des données connectées
  const [systemStats, setSystemStats] = useState({
    totalUsers: 0, totalShops: 0, grossVolume: 0, platformRevenue: 0, activeProPlans: 0
  });
  const [usersList, setUsersList] = useState([]);
  const [shopsList, setShopsList] = useState([]);

  // ================= CHARGEMENT DES DONNÉES (FETCH API) =================
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      // 1. Récupération des statistiques
      const dataStats = await apiFetch(`${ADMIN_API_URL}?action=get_stats`);
      if (dataStats.success) setSystemStats(dataStats.stats);

      // 2. Récupération des utilisateurs
      const dataUsers = await apiFetch(`${ADMIN_API_URL}?action=get_users`);
      if (dataUsers.success) setUsersList(dataUsers.users);

      // 3. Récupération des boutiques
      const dataShops = await apiFetch(`${ADMIN_API_URL}?action=get_shops`);
      if (dataShops.success) setShopsList(dataShops.shops);

    } catch (err) {
      console.error("Échec du chargement des données admin :", err.message);
      setErrorMsg("Impossible de charger les données. Utilisation du mode démonstration.");
      loadMockData();
    } finally {
      setLoading(false);
    }
  };

  const loadMockData = () => {
    setSystemStats({ totalUsers: 1420, totalShops: 85, grossVolume: 125400, platformRevenue: 12540, activeProPlans: 12 });
    setUsersList([
      { id: 1, nom: "Mwami Mukingi Elisée", email: "elisee.mwami@goobol.com", role: "client", statut: "actif", date: "10 Jan 2026" },
      { id: 2, nom: "Altech Énergie Sarl", email: "contact@altech-energie.com", role: "vendeur", statut: "actif", date: "15 Fév 2026" },
      { id: 4, nom: "Kivu Tech Solution", email: "kivutech@yahoo.fr", role: "vendeur", statut: "en_attente_de_paiement", date: "10 Mai 2026" }
    ]);
    setShopsList([
      { id: 1, vendeur_id: 2, nom: "Altech Énergie Sarl", forfait: "pro", articles: 45, CA: 24500, certification: true },
      { id: 2, vendeur_id: 4, nom: "Kivu Tech Solution", forfait: "standard", articles: 12, CA: 3200, certification: false }
    ]);
  };

  // ================= ACTIONS ADMINISTRATEUR (POST API) =================

  const toggleUserStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'actif' ? 'suspendu' : 'actif';
    const previousList = [...usersList];
    
    // Optimistic UI Update
    setUsersList(usersList.map(u => u.id === id ? { ...u, statut: newStatus } : u));

    try {
      const data = await apiFetch(`${ADMIN_API_URL}?action=toggle_user_status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: id, statut: newStatus })
      });
      if (!data.success) {
        setUsersList(previousList);
        setErrorMsg("Échec de la mise à jour du statut utilisateur.");
      }
    } catch (e) {
      setUsersList(previousList);
      setErrorMsg(`Erreur réseau : ${e.message}`);
    }
  };

  const certifyShop = async (id, vendeurId) => {
    const previousList = [...shopsList];
    
    // Optimistic UI Update
    setShopsList(shopsList.map(s => s.id === id ? { ...s, forfait: 'pro', certification: true } : s));
    
    try {
      const data = await apiFetch(`${ADMIN_API_URL}?action=certify_shop`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vendeur_id: vendeurId })
      });
      if (!data.success) {
        setShopsList(previousList);
        setErrorMsg("Échec de la certification de la boutique.");
      }
    } catch (e) {
      setShopsList(previousList);
      setErrorMsg(`Erreur réseau lors de la certification : ${e.message}`);
    }
  };

  // ================= GESTION DU THÈME =================
  const getTheme = () => {
    switch (themeColor) {
      case 'orange': return { primary: 'bg-[#e47911]', text: 'text-[#e47911]', light: 'bg-orange-50', hover: 'hover:bg-[#e47911]' };
      case 'emerald': return { primary: 'bg-[#057a55]', text: 'text-[#057a55]', light: 'bg-emerald-50', hover: 'hover:bg-[#057a55]' };
      case 'purple': return { primary: 'bg-[#7e22ce]', text: 'text-[#7e22ce]', light: 'bg-purple-50', hover: 'hover:bg-[#7e22ce]' };
      case 'slate': return { primary: 'bg-[#1e293b]', text: 'text-[#1e293b]', light: 'bg-slate-100', hover: 'hover:bg-[#1e293b]' };
      case 'blue': 
      default: return { primary: 'bg-[#1d4ed8]', text: 'text-[#1d4ed8]', light: 'bg-blue-50', hover: 'hover:bg-[#1d4ed8]' };
    }
  };
  const theme = getTheme();

  if (loading) return <div className="min-h-screen flex justify-center items-center font-bold text-gray-500">Chargement de l'Administration Centrale...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800 flex">
      
      {/* BARRE LATÉRALE */}
      <aside className={`w-64 ${theme.primary} text-white flex flex-col justify-between hidden md:flex shrink-0 transition-colors duration-300`}>
        <div>
          <div className="h-16 px-6 border-b border-white/10 flex items-center gap-3">
            <ShieldAlert size={24} className="text-white/90" />
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none">Goobol SI</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Super Admin</span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'overview' ? 'bg-white/20' : 'hover:bg-white/10 text-white/80'}`}>
              <Activity size={18} /> Surveillance Globale
            </button>
            <button onClick={() => setActiveTab('users')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'users' ? 'bg-white/20' : 'hover:bg-white/10 text-white/80'}`}>
              <Users size={18} /> Base Utilisateurs
            </button>
            <button onClick={() => setActiveTab('shops')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'shops' ? 'bg-white/20' : 'hover:bg-white/10 text-white/80'}`}>
              <Store size={18} /> Réseau de Boutiques
            </button>
            <button onClick={() => setActiveTab('finance')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'finance' ? 'bg-white/20' : 'hover:bg-white/10 text-white/80'}`}>
              <Database size={18} /> Flux & Commissions
            </button>
            <div className="pt-4 mt-4 border-t border-white/10">
              <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'settings' ? 'bg-white/20' : 'hover:bg-white/10 text-white/80'}`}>
                <Settings size={18} /> Paramètres Système
              </button>
            </div>
          </nav>
        </div>
        <div className="p-4">
          <Link to="/login" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-white/80 hover:bg-white/10 transition-all">
            <LogOut size={18} /> Fermer la session
          </Link>
        </div>
      </aside>

      {/* CONTENU CENTRAL */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-wider text-gray-700">Gestion de la Plateforme</h2>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Connecté DB
            </span>
            <div className={`w-8 h-8 rounded-full ${theme.primary} text-white flex items-center justify-center font-bold text-xs shadow-md transition-colors`}>SA</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* TAB 1: VUE D'ENSEMBLE */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border shadow-sm">
                    <p className="text-[10px] font-black uppercase text-gray-400">Comptes Inscrits</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1">{systemStats.totalUsers}</h3>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border shadow-sm">
                    <p className="text-[10px] font-black uppercase text-gray-400">Boutiques Actives</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1">{systemStats.totalShops}</h3>
                    <p className="text-[10px] font-bold text-gray-500 mt-1">Dont {systemStats.activeProPlans} certifiées Pro</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border shadow-sm">
                    <p className="text-[10px] font-black uppercase text-gray-400">Volume Brut (CA)</p>
                    <h3 className="text-2xl font-black text-gray-900 mt-1 font-mono">{systemStats.grossVolume} $</h3>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border shadow-sm ring-1 ring-emerald-500/20">
                    <p className="text-[10px] font-black uppercase text-emerald-600">Revenus Goobol (10%)</p>
                    <h3 className="text-2xl font-black text-emerald-700 mt-1 font-mono">{systemStats.platformRevenue} $</h3>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: UTILISATEURS */}
            {activeTab === 'users' && (
              <div className="bg-white border rounded-2xl shadow-sm overflow-hidden animate-in fade-in duration-200">
                <div className="p-5 border-b bg-gray-50/50"><h3 className="text-sm font-black uppercase text-gray-800">Comptes Utilisateurs (Table Unifiée)</h3></div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase font-black text-gray-500 border-b">
                      <tr>
                        <th className="py-3 px-5">ID</th><th className="py-3 px-5">Identité</th><th className="py-3 px-5">Rôle</th><th className="py-3 px-5">Statut Actuel</th><th className="py-3 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {usersList.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50/50">
                          <td className="py-3 px-5 font-mono text-gray-500">USR-{user.id}</td>
                          <td className="py-3 px-5"><p className="font-bold text-gray-900">{user.nom}</p><p className="text-[10px] text-gray-500">{user.email}</p></td>
                          <td className="py-3 px-5"><span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[10px] font-black uppercase">{user.role}</span></td>
                          <td className="py-3 px-5"><span className={`font-bold ${user.statut === 'actif' ? 'text-emerald-600' : 'text-rose-600'}`}>{user.statut}</span></td>
                          <td className="py-3 px-5 text-right">
                            <button onClick={() => toggleUserStatus(user.id, user.statut)} className="text-[10px] font-bold px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                              {user.statut === 'actif' ? 'Suspendre' : 'Réactiver'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: BOUTIQUES & CERTIFICATIONS */}
            {activeTab === 'shops' && (
              <div className="bg-white border rounded-2xl shadow-sm overflow-hidden animate-in fade-in duration-200">
                <div className="p-5 border-b bg-gray-50/50"><h3 className="text-sm font-black uppercase text-gray-800">Réseau des Marchands</h3></div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-gray-50 text-[10px] uppercase font-black text-gray-500 border-b">
                      <tr>
                        <th className="py-3 px-5">Boutique</th><th className="py-3 px-5">Forfait</th><th className="py-3 px-5 font-mono">Volume Ventes</th><th className="py-3 px-5 text-right">Certification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium">
                      {shopsList.map((shop) => (
                        <tr key={shop.id} className="hover:bg-gray-50/50">
                          <td className="py-3 px-5 font-bold text-gray-900">{shop.nom}</td>
                          <td className="py-3 px-5"><span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-[10px] font-black uppercase">{shop.forfait}</span></td>
                          <td className="py-3 px-5 font-mono font-bold">{shop.CA} $</td>
                          <td className="py-3 px-5 text-right">
                            {shop.certification ? (
                              <span className="inline-flex text-emerald-700 text-[10px] font-black uppercase px-2 py-1 rounded"><ShieldCheck size={12}/> Certifié Pro</span>
                            ) : (
                              <button onClick={() => certifyShop(shop.id, shop.vendeur_id)} className={`text-[10px] font-bold px-3 py-1.5 rounded-lg text-white transition-colors ${theme.primary} ${theme.hover}`}>Approuver Forfait Pro</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: FLUX FINANCIERS */}
            {activeTab === 'finance' && (
              <div className="bg-white border rounded-2xl p-6 shadow-sm animate-in fade-in duration-200">
                <h3 className="text-sm font-black uppercase text-gray-800 border-b pb-4 mb-4">Trésorerie de la plateforme</h3>
                <div className="bg-emerald-50 text-emerald-700 p-4 rounded-xl border border-emerald-100 flex items-center gap-3 w-fit">
                  <Percent size={24} />
                  <div><p className="text-[10px] font-black uppercase">Solde Commissions Goobol</p><p className="text-xl font-black font-mono">{systemStats.platformRevenue},00 $</p></div>
                </div>
              </div>
            )}

            {/* TAB 5: PARAMÈTRES ET THEME (FONCTION DE COULEUR) */}
            {activeTab === 'settings' && (
              <div className="bg-white border rounded-2xl p-6 shadow-sm space-y-6 animate-in fade-in duration-200">
                <h3 className="text-sm font-black uppercase text-gray-800 border-b pb-3 mb-4">Configurations de l'environnement</h3>
                
                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-2 mb-3"><Palette size={18} className="text-gray-700"/><h4 className="text-xs font-bold text-gray-900 uppercase">Thème de couleur du back-office</h4></div>
                  <p className="text-[11px] text-gray-500 mb-4">Comme demandé, vous pouvez personnaliser la couleur de votre interface d'administration ci-dessous :</p>
                  
                  <div className="flex flex-wrap gap-3">
                    {[
                      { id: 'blue', label: 'Bleu', color: 'bg-[#1d4ed8]' },
                      { id: 'slate', label: 'Ardoise', color: 'bg-[#1e293b]' },
                      { id: 'orange', label: 'Orange', color: 'bg-[#e47911]' },
                      { id: 'emerald', label: 'Vert', color: 'bg-[#057a55]' },
                      { id: 'purple', label: 'Violet', color: 'bg-[#7e22ce]' }
                    ].map((t) => (
                      <button 
                        key={t.id} onClick={() => setThemeColor(t.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-bold transition-all ${themeColor === t.id ? 'border-gray-900 bg-white shadow-md scale-105' : 'border-gray-200 bg-white hover:bg-gray-100'}`}
                      >
                        <span className={`w-4 h-4 rounded-full ${t.color} shadow-inner`}></span>{t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}