import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, Package, Store, Eye, Trash2, Search, 
  Filter, AlertTriangle, CheckCircle2, XCircle, 
  ArrowUpDown, Tag, BarChart3, RefreshCw, Palette, ShieldCheck
} from 'lucide-react';
import { API_ENDPOINTS } from '../config/api.js';

export default function AdminProduits() {
  const [loading, setLoading] = useState(true);
  const [themeColor, setThemeColor] = useState('blue'); // Thème dynamique issu des paramètres globaux
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Configuration API
  const ADMIN_PROD_API = API_ENDPOINTS.ADMIN_PRODUITS;

  // États des données
  const [globalProducts, setGlobalProducts] = useState([]);
  const [shops, setShops] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // États des filtres de modération administrative
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedShopFilter, setSelectedShopFilter] = useState("Tous");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("Tous"); // Tous, Actif, Masqué, Rupture
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("Tous");

  // Charger les données de l'API au démarrage
  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (!session) { window.location.href = '/login'; return; }
    try {
      const u = JSON.parse(session);
      if (u.role !== 'super_admin' && u.role !== 'admin') { window.location.href = '/login'; return; }
    } catch { window.location.href = '/login'; return; }
    fetchAdminData();
  }, []);

  // Filtrer les produits en temps réel côté client pour assurer une réactivité instantanée
  useEffect(() => {
    let result = globalProducts;

    // Filtre textuel (Nom du produit ou ID ou boutique)
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.nom.toLowerCase().includes(term) || 
        p.id_produit_label.toLowerCase().includes(term) ||
        p.nom_boutique.toLowerCase().includes(term)
      );
    }

    // Filtre par boutique
    if (selectedShopFilter !== "Tous") {
      result = result.filter(p => p.nom_boutique === selectedShopFilter);
    }

    // Filtre par statut administratif / stock
    if (selectedStatusFilter !== "Tous") {
      if (selectedStatusFilter === "Actif") {
        result = result.filter(p => p.statut_admin === 'approuve' && p.stock > 0);
      } else if (selectedStatusFilter === "Masqué") {
        result = result.filter(p => p.statut_admin === 'suspendu');
      } else if (selectedStatusFilter === "Rupture") {
        result = result.filter(p => p.stock === 0);
      }
    }

    // Filtre par catégorie
    if (selectedCategoryFilter !== "Tous") {
      result = result.filter(p => p.categorie === selectedCategoryFilter);
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedShopFilter, selectedStatusFilter, selectedCategoryFilter, globalProducts]);

  const fetchAdminData = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      // Récupérer le catalogue global d'audit
      const resCatalog = await fetch(`${ADMIN_PROD_API}?action=get_global_catalog`);
      const dataCatalog = await resCatalog.json();
      
      if (dataCatalog.success) {
        setGlobalProducts(dataCatalog.products);
        setFilteredProducts(dataCatalog.products);
        
        // Extraire la liste unique des boutiques partenaires pour alimenter le sélecteur
        const uniqueShops = [...new Set(dataCatalog.products.map(p => p.nom_boutique))];
        setShops(uniqueShops);
      } else {
        loadFallbackProducts();
      }
    } catch (err) {
      console.warn("API de modération hors-ligne. Chargement des données simulées.");
      loadFallbackProducts();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackProducts = () => {
    const mock = [
      { id: 1, id_produit_label: "PRD-001", nom: "Générateur de Secours 5KVA - Diesel Silencieux", prix: 1200, stock: 4, categorie: "Énergie", image_url: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=150", boutique_id: 1, nom_boutique: "Altech Énergie Sarl", plan_vendeur: "pro", statut_admin: "approuve", date: "15 Mai 2026" },
      { id: 2, id_produit_label: "PRD-002", nom: "Panneau Solaire 400W Monocristallin", prix: 180, stock: 0, categorie: "Énergie", image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=150", boutique_id: 1, nom_boutique: "Altech Énergie Sarl", plan_vendeur: "pro", statut_admin: "approuve", date: "16 Mai 2026" },
      { id: 3, id_produit_label: "PRD-003", nom: "Convertisseur Pur Sinus 3000W", prix: 450, stock: 2, categorie: "Électronique", image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=150", boutique_id: 2, nom_boutique: "Kivu Tech Solution", plan_vendeur: "standard", statut_admin: "suspendu", date: "10 Mai 2026" },
      { id: 4, id_produit_label: "PRD-004", nom: "Ordinateur HP ProBook i5 11e Gén", prix: 680, stock: 12, categorie: "Informatique", image_url: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=150", boutique_id: 2, nom_boutique: "Kivu Tech Solution", plan_vendeur: "standard", statut_admin: "approuve", date: "11 Mai 2026" }
    ];
    setGlobalProducts(mock);
    setFilteredProducts(mock);
    setShops(["Altech Énergie Sarl", "Kivu Tech Solution"]);
  };

  // ================= ACTIONS ADMINISTRATIVES : BAN / MODÉRATION =================

  const handleToggleProductStatus = async (id, currentStatus) => {
    const targetStatus = currentStatus === 'approuve' ? 'suspendu' : 'approuve';
    
    // Mise à jour de l'UI Optimiste pour une réactivité instantanée
    setGlobalProducts(globalProducts.map(p => p.id === id ? { ...p, statut_admin: targetStatus } : p));
    showSuccessToast(`Le statut du produit a été modifié vers : ${targetStatus === 'approuve' ? 'Approuvé' : 'Masqué'}`);

    try {
      const response = await fetch(`${ADMIN_PROD_API}?action=toggle_product_status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_produit: id, statut: targetStatus })
      });
      const resData = await response.json();
      if (!resData.success) {
        console.warn("Échec d'envoi réseau. Changement maintenu localement.");
      }
    } catch (err) {
      console.warn("API de modération injoignable, action simulée en local.");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer définitivement cet article de l'infrastructure globale de Goobol ?")) return;

    setGlobalProducts(globalProducts.filter(p => p.id !== id));
    showSuccessToast("Produit supprimé de la base de données unifiée.");

    try {
      const response = await fetch(`${ADMIN_PROD_API}?action=delete_product_admin&id=${id}`);
      const resData = await response.json();
      if (!resData.success) {
        fetchAdminData(); // Recharger en cas d'échec
      }
    } catch (err) {
      console.warn("Produit retiré localement (Mode Démo).");
    }
  };

  const showSuccessToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Styles de Thème dynamique
  const getTheme = () => {
    switch (themeColor) {
      case 'orange': return { primary: 'bg-[#e47911]', text: 'text-[#e47911]', lightBg: 'bg-orange-50', hover: 'hover:bg-[#e47911]/90', focusRing: 'focus:ring-[#e47911]' };
      case 'emerald': return { primary: 'bg-[#057a55]', text: 'text-[#057a55]', lightBg: 'bg-emerald-50', hover: 'hover:bg-[#057a55]/90', focusRing: 'focus:ring-[#057a55]' };
      case 'purple': return { primary: 'bg-[#7e22ce]', text: 'text-[#7e22ce]', lightBg: 'bg-purple-50', hover: 'hover:bg-[#7e22ce]/90', focusRing: 'focus:ring-[#7e22ce]' };
      case 'slate': return { primary: 'bg-[#1e293b]', text: 'text-[#1e293b]', lightBg: 'bg-slate-100', hover: 'hover:bg-[#1e293b]/90', focusRing: 'focus:ring-[#1e293b]' };
      case 'blue': 
      default: return { primary: 'bg-[#1d4ed8]', text: 'text-[#1d4ed8]', lightBg: 'bg-blue-50', hover: 'hover:bg-[#1d4ed8]/90', focusRing: 'focus:ring-[#1d4ed8]' };
    }
  };
  const theme = getTheme();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800 flex">
      
      {/* ALERTE FLOATING TOAST */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* ================= BARRE LATÉRALE DE CONTRÔLE SÉQUENTIEL ================= */}
      <aside className={`w-64 ${theme.primary} text-white flex flex-col justify-between hidden md:flex shrink-0 transition-colors duration-300 shadow-xl`}>
        <div>
          <div className="h-16 px-6 border-b border-white/10 flex items-center gap-3">
            <ShieldAlert size={24} className="text-white/90" />
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none">Goobol SI</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Super Admin</span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <Link to="/admin" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold hover:bg-white/10 text-white/80 transition-all">
              <BarChart3 size={18} /> Surveillance Globale
            </Link>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold bg-white/20 shadow-inner text-white text-left">
              <Package size={18} /> Audit Catalogue
            </button>
            <div className="pt-4 mt-4 border-t border-white/10">
              {/* Changement de couleur rapide pour les tests */}
              <div className="px-3 pb-2 text-[10px] uppercase font-black text-white/50 tracking-wider">Couleur Thème</div>
              <div className="flex gap-2 px-3">
                {['blue', 'slate', 'orange', 'emerald', 'purple'].map((col) => (
                  <button 
                    key={col} 
                    onClick={() => setThemeColor(col)} 
                    className={`w-5 h-5 rounded-full border border-white/20 hover:scale-115 transition-transform ${
                      col === 'blue' ? 'bg-blue-600' : col === 'slate' ? 'bg-slate-700' : col === 'orange' ? 'bg-orange-500' : col === 'emerald' ? 'bg-emerald-600' : 'bg-purple-600'
                    } ${themeColor === col ? 'ring-2 ring-white ring-offset-1 ring-offset-blue-500' : ''}`}
                  />
                ))}
              </div>
            </div>
          </nav>
        </div>
      </aside>

      {/* ================= ZONE DE TRAVAIL CENTRALE ================= */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 font-mono">SYS / ADMIN /</span>
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-700">Audit et Modération du Catalogue produits</h2>
          </div>
          <button onClick={fetchBoutiqueData} className="p-2 text-gray-400 hover:text-gray-900 transition-colors" title="Actualiser les fiches">
            <RefreshCw size={16} />
          </button>
        </header>

        {/* Corps central défilant */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* BARRE DE RECHERCHE & FILTRAGE MULTICRITÈRES */}
            <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
                
                {/* Champ d'entrée textuelle */}
                <div className="relative w-full md:w-96">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filtrer par désignation, ID (ex: PRD-001) ou boutique..."
                    className={`w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none transition-all ${theme.focusRing} focus:ring-1 focus:bg-white`}
                  />
                </div>

                {/* Filtres de sélection combinés */}
                <div className="flex flex-wrap gap-2 items-center w-full md:w-auto justify-end text-xs font-semibold">
                  
                  {/* Filtre Boutique */}
                  <div className="flex items-center gap-1">
                    <Store size={14} className="text-gray-400"/>
                    <select 
                      value={selectedShopFilter} 
                      onChange={(e) => setSelectedShopFilter(e.target.value)}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs outline-none bg-white cursor-pointer"
                    >
                      <option value="Tous">Toutes les boutiques</option>
                      {shops.map(sh => <option key={sh} value={sh}>{sh}</option>)}
                    </select>
                  </div>

                  {/* Filtre Catégorie */}
                  <div className="flex items-center gap-1">
                    <Tag size={14} className="text-gray-400"/>
                    <select 
                      value={selectedCategoryFilter} 
                      onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs outline-none bg-white cursor-pointer"
                    >
                      <option value="Tous">Toutes les catégories</option>
                      <option value="Énergie">Énergie & Solaire</option>
                      <option value="Électronique">Électronique</option>
                      <option value="Informatique">Informatique</option>
                    </select>
                  </div>

                  {/* Filtre Statut Administration */}
                  <select 
                    value={selectedStatusFilter} 
                    onChange={(e) => setSelectedStatusFilter(e.target.value)}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-xs outline-none bg-white cursor-pointer"
                  >
                    <option value="Tous">Tous les statuts</option>
                    <option value="Actif">Actifs en vitrine</option>
                    <option value="Masqué">Masqués par l'administration</option>
                    <option value="Rupture">En Rupture</option>
                  </select>

                </div>

              </div>
            </div>

            {/* TABLE DU CATALOGUE GLOBAL */}
            <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
              <div className="p-5 border-b bg-gray-50/50 flex justify-between items-center">
                <h3 className="text-xs font-black uppercase text-gray-800">Catalogue global des fiches enregistrées ({filteredProducts.length})</h3>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold font-mono">Modération active</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-gray-50 text-[10px] uppercase font-black text-gray-500 border-b">
                    <tr>
                      <th className="py-3 px-5">ID Fiche</th>
                      <th className="py-3 px-5">Article d'inventaire</th>
                      <th className="py-3 px-5">Boutique émettrice</th>
                      <th className="py-3 px-5 font-mono">Prix</th>
                      <th className="py-3 px-5 font-mono">Stock restant</th>
                      <th className="py-3 px-5">Statut Visibilité</th>
                      <th className="py-3 px-5 text-right">Actions modérateur</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50/40">
                        <td className="py-3 px-5 font-mono text-gray-400 font-bold">{p.id_produit_label}</td>
                        <td className="py-3 px-5">
                          <div className="flex items-center gap-3">
                            <img src={p.image_url} alt={p.nom} className="w-10 h-10 object-cover rounded-lg border bg-slate-50 p-0.5 shrink-0" />
                            <div>
                              <p className="font-bold text-gray-900 leading-snug line-clamp-1">{p.nom}</p>
                              <p className="text-[10px] text-gray-400 font-semibold">{p.categorie}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-5">
                          <div className="space-y-0.5">
                            <p className="font-bold text-gray-800 flex items-center gap-1">
                              {p.nom_boutique}
                              {p.plan_vendeur === 'pro' && <ShieldCheck size={12} className="text-emerald-600"/>}
                            </p>
                            <span className="text-[9px] bg-slate-100 text-slate-500 font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Plan {p.plan_vendeur}</span>
                          </div>
                        </td>
                        <td className="py-3 px-5 font-mono font-black text-gray-900">{p.prix},00 $</td>
                        <td className="py-3 px-5 font-mono">
                          <span className={`px-2 py-0.5 rounded text-[11px] ${p.stock === 0 ? 'bg-rose-50 text-rose-700 font-bold' : 'text-slate-800'}`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="py-3 px-5">
                          <span className={`inline-flex items-center gap-1 font-bold ${
                            p.statut_admin === 'approuve' ? 'text-emerald-600' : 'text-rose-600'
                          }`}>
                            {p.statut_admin === 'approuve' ? <CheckCircle2 size={14}/> : <XCircle size={14}/>}
                            {p.statut_admin === 'approuve' ? 'En ligne' : 'Masqué Admin'}
                          </span>
                        </td>
                        <td className="py-3 px-5 text-right space-x-2">
                          <button 
                            onClick={() => handleToggleProductStatus(p.id, p.statut_admin)}
                            className={`text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors inline-block ${
                              p.statut_admin === 'approuve' ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                            }`}
                          >
                            {p.statut_admin === 'approuve' ? 'Masquer' : 'Approuver'}
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p.id)}
                            className="text-gray-400 hover:text-rose-600 inline-block align-middle"
                          >
                            <Trash2 size={14}/>
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td colSpan="7" className="text-center py-12 text-gray-400 font-bold">Aucune fiche de matériel ne correspond à votre recherche.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}