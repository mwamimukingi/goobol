import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Store, ShieldCheck, DollarSign, Package, Percent, 
  CheckCircle2, TrendingUp, Layers, Plus, Edit3, 
  Trash2, Eye, ShoppingBag, Truck, MapPin, 
  Upload, Save, AlertCircle, X, ArrowUpRight, Palette
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function DashboardVendeur() {
  // Navigation principale de la console
  const [activeSubTab, setActiveSubTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Configuration de l'API
  const API_URL = 'http://localhost/goobol_api/index.php';

  // Session de l'utilisateur connecté
  const [vendorUser, setVendorUser] = useState(null);
  const [currentPlan, setCurrentPlan] = useState('pro'); 
  const [isUpgrading, setIsUpgrading] = useState(false);

  // Thème de couleur personnalisé (Rappel : Fonctionnalité de changement de couleur des réglages)
  const [themeColor, setThemeColor] = useState('slate'); // slate, blue, orange, emerald

  // ================= ETATS DE DONNÉES DE LA BOUTIQUE =================
  const [shopProfile, setShopProfile] = useState({
    id: null,
    nom: "Altech Énergie Sarl",
    telephone: "+243 995 123 456",
    adresse: "Goma, Av. Les Volcans, N° 45",
    description: "Spécialiste en solutions énergétiques, panneaux solaires et générateurs de secours de haute puissance au Nord-Kivu."
  });

  const [myProducts, setMyProducts] = useState([]);
  const [clientOrders, setClientOrders] = useState([]);

  // États pour la modale de produit (Ajout / Édition)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ nom: '', prix: '', stock: '', categorie: 'Énergie', image_url: '' });

  // ================= CHARGEMENT INITIAL & SYNCHRONISATION API =================
  useEffect(() => {
    // 1. Récupération et contrôle de la session utilisateur
    const session = localStorage.getItem('user_session');
    if (!session) {
      window.location.href = '/login';
      return;
    }
    
    try {
      const userData = JSON.parse(session);
      if (userData.role !== 'vendeur') {
        window.location.href = '/login';
        return;
      }
      setVendorUser(userData);
      fetchBoutiqueData(userData);
    } catch (e) {
      console.error("Erreur d'initialisation de session", e);
      window.location.href = '/login';
    }
  }, []);

  // Fonction de récupération des données depuis l'API PHP
  const fetchBoutiqueData = async (user) => {
    setLoading(true);
    setErrorMsg("");
    try {
      // Étape A : On cherche la boutique associée à l'ID utilisateur
      const dataBoutique = await apiFetch(`http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/auth_api.php?action=get_boutique&user_id=${user.id_user || user.id}`);
      
      let boutiqueId = null;
      if (dataBoutique.success) {
        setShopProfile({
          id: dataBoutique.boutique.id,
          nom: dataBoutique.boutique.nom_boutique,
          telephone: dataBoutique.boutique.telephone_pro,
          adresse: dataBoutique.boutique.adresse_physique,
          description: dataBoutique.boutique.description
        });
        setCurrentPlan(dataBoutique.boutique.forfait);
        boutiqueId = dataBoutique.boutique.id;
      }

      // Étape B : Si on a un ID de boutique, on récupère ses produits et ses commandes
      if (boutiqueId) {
        const dataProducts = await apiFetch(`${API_URL}?action=boutique_products&boutique_id=${boutiqueId}`);
        if (Array.isArray(dataProducts)) {
          setMyProducts(dataProducts);
        }

        const dataOrders = await apiFetch(`${API_URL}?action=boutique_orders&boutique_id=${boutiqueId}`);
        if (Array.isArray(dataOrders)) {
          setClientOrders(dataOrders);
        }
      } else {
        // Mode Fallback (Sécurité hors-ligne) si la boutique n'est pas encore créée en base de données
        loadOfflineMockData();
      }
    } catch (err) {
      console.error("Échec du chargement des données boutique :", err.message);
      setErrorMsg("Impossible de charger les données. Mode démonstration actif.");
      loadOfflineMockData();
    } finally {
      setLoading(false);
    }
  };

  const loadOfflineMockData = () => {
    // Chargement de données statiques d'illustrations si MySQL est hors service
    setMyProducts([
      { id: "PRD-001", nom: "Générateur de Secours 5KVA - Diesel Silencieux", prix: 1200, stock: 4, categorie: "Énergie", image_url: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=150" },
      { id: "PRD-002", nom: "Panneau Solaire 400W Monocristallin", prix: 180, stock: 15, categorie: "Énergie", image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=150" },
      { id: "PRD-003", nom: "Convertisseur Pur Sinus 3000W", prix: 450, stock: 1, categorie: "Électronique", image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=150" }
    ]);
    setClientOrders([
      { id: "GB-2026-84920", client: "Mwami Mukingi Elisée", produit: "Générateur de Secours 5KVA", qte: 1, total: 1200, date: "15 Mai 2026", statutLogistique: "En transit" },
      { id: "GB-2026-91104", client: "Esdras Kabamba", produit: "Panneau Solaire 400W", qte: 2, total: 360, date: "16 Mai 2026", statutLogistique: "En préparation" }
    ]);
  };

  // ================= OPERATIONS DES MATÉRIELS (CRUD) =================

  const openAddModal = () => {
    setEditingProduct(null);
    setProductForm({ nom: '', prix: '', stock: '', categorie: 'Énergie', image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=150' });
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product.id);
    setProductForm({ nom: product.nom, prix: product.prix, stock: product.stock, categorie: product.categorie, image_url: product.image_url });
    setIsModalOpen(true);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...productForm,
      id: editingProduct,
      boutique_id: shopProfile.id || 1, // Fallback ID
      prix: Number(productForm.prix),
      stock: Number(productForm.stock)
    };

    try {
      const resData = await apiFetch(`${API_URL}?action=products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (resData.success) {
        showSuccessAlert("Le catalogue a bien été mis à jour.");
        fetchBoutiqueData(vendorUser);
      } else {
        setErrorMsg(resData.message || "Échec de la mise à jour du catalogue.");
        applyProductChangesLocally();
      }
    } catch (err) {
      setErrorMsg(`Erreur réseau : ${err.message}`);
      applyProductChangesLocally();
    }
    setIsModalOpen(false);
  };

  const applyProductChangesLocally = () => {
    if (editingProduct) {
      setMyProducts(myProducts.map(p => p.id === editingProduct ? { ...p, ...productForm, prix: Number(productForm.prix), stock: Number(productForm.stock) } : p));
    } else {
      const newProd = {
        id: `PRD-00${myProducts.length + 1}`,
        nom: productForm.nom,
        prix: Number(productForm.prix),
        stock: Number(productForm.stock),
        categorie: productForm.categorie,
        image_url: productForm.image_url
      };
      setMyProducts([...myProducts, newProd]);
    }
    showSuccessAlert("Changement appliqué localement (Mode Démo).");
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Voulez-vous retirer cet article de la plateforme Goobol ?")) return;

    try {
      const resData = await apiFetch(`${API_URL}?action=delete_product&id=${id}`);
      if (resData.success) {
        showSuccessAlert("Article supprimé.");
        fetchBoutiqueData(vendorUser);
      } else {
        setErrorMsg(resData.message || "Échec de la suppression.");
        setMyProducts(myProducts.filter(p => p.id !== id));
      }
    } catch (err) {
      setErrorMsg(`Erreur réseau : ${err.message}`);
      setMyProducts(myProducts.filter(p => p.id !== id));
    }
  };

  // ================= SUIVI ET ROUTAGE LOGISTIQUE =================
  const updateOrderStatus = async (orderId, newStatus) => {
    const previousOrders = [...clientOrders];
    setClientOrders(clientOrders.map(o => o.id === orderId ? { ...o, statutLogistique: newStatus } : o));
    
    try {
      const resData = await apiFetch(`${API_URL}?action=update_delivery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commande_id: orderId, statut: newStatus })
      });
      if (resData.success) {
        showSuccessAlert("Statut logistique mis à jour avec succès.");
      } else {
        setClientOrders(previousOrders);
        setErrorMsg("Échec de la mise à jour du statut logistique.");
      }
    } catch (err) {
      setClientOrders(previousOrders);
      setErrorMsg(`Erreur réseau : ${err.message}`);
    }
  };

  // ================= MISE À JOUR ABONNEMENTS ET PARAMÈTRES =================
  const handleUpgradePlan = async (planName) => {
    setIsUpgrading(true);
    try {
      const data = await apiFetch(`http://localhost/goobol_api/auth_api.php?action=update_forfait`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: vendorUser.id_user || vendorUser.id, forfait: planName })
      });
      if (data.success) {
        setCurrentPlan(planName);
        showSuccessAlert(`Votre boutique utilise maintenant le Forfait ${planName.toUpperCase()}`);
      } else {
        setErrorMsg(data.message || "Échec de la mise à jour du forfait.");
      }
    } catch (e) {
      setErrorMsg(`Erreur réseau lors de la mise à jour du forfait : ${e.message}`);
    } finally {
      setIsUpgrading(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch(`http://localhost/goobol_api/auth_api.php?action=update_boutique`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: vendorUser.id_user || vendorUser.id,
          nom_boutique: shopProfile.nom,
          telephone_pro: shopProfile.telephone,
          adresse_physique: shopProfile.adresse,
          description: shopProfile.description
        })
      });
      if (data.success) {
        showSuccessAlert("Informations de l'entreprise enregistrées en base de données.");
      } else {
        setErrorMsg(data.message || "Échec de l'enregistrement des paramètres.");
      }
    } catch (err) {
      setErrorMsg(`Erreur réseau : ${err.message}`);
    }
  };

  // Alertes de notifications temporaires
  const showSuccessAlert = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Calculs financiers dynamiques
  const businessVolume = myProducts.reduce((acc, p) => acc + (p.prix * p.stock), 0);
  const totalSalesVolume = clientOrders.reduce((acc, o) => acc + o.total, 0);
  const totalCommissions = totalSalesVolume * 0.10; // Commission standard 10%

  // Détermination de la couleur de thème (settings)
  const getThemeClasses = () => {
    switch (themeColor) {
      case 'blue': return { bg: 'bg-[#1a56db]', text: 'text-[#1a56db]', border: 'border-[#1a56db]', ring: 'focus:ring-[#1a56db]', hover: 'hover:bg-[#1a56db]' };
      case 'orange': return { bg: 'bg-[#e47911]', text: 'text-[#e47911]', border: 'border-[#e47911]', ring: 'focus:ring-[#e47911]', hover: 'hover:bg-[#e47911]' };
      case 'emerald': return { bg: 'bg-[#057a55]', text: 'text-[#057a55]', border: 'border-[#057a55]', ring: 'focus:ring-[#057a55]', hover: 'hover:bg-[#057a55]' };
      default: return { bg: 'bg-[#19222d]', text: 'text-slate-900', border: 'border-slate-800', ring: 'focus:ring-slate-950', hover: 'hover:bg-slate-800' };
    }
  };

  const theme = getThemeClasses();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-[#111] antialiased">
      
      {/* NOTIFICATION D'ACTION EN HAUT */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* HEADER DE LA BOUTIQUE PRO */}
      <header className="bg-[#19222d] px-6 py-3 flex items-center justify-between text-white shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-baseline">
            <span className="text-xl font-black tracking-tighter text-white">goobol</span>
            <span className="text-xs font-bold text-orange-400 ml-0.5">business</span>
          </Link>
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold bg-slate-800/60 px-3 py-1 rounded-md">
            <Store size={14} className="text-orange-400" /> {shopProfile.nom}
          </div>
        </div>
        <button onClick={() => { localStorage.removeItem('user_session'); window.location.href = '/login'; }} className="text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors">
          Quitter l'Espace
        </button>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ================= BARRE LATÉRALE DE CONTRÔLE COMPLÈTE ================= */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-1 h-fit">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block px-3 mb-2">Gestion Boutique</span>
          
          <button onClick={() => setActiveSubTab('overview')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'overview' ? 'bg-[#19222d] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
            <TrendingUp size={16} /> Tableau de Bord
          </button>
          <button onClick={() => setActiveSubTab('products')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'products' ? 'bg-[#19222d] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Package size={16} /> Catalogue Articles ({myProducts.length})
          </button>
          <button onClick={() => setActiveSubTab('orders')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'orders' ? 'bg-[#19222d] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
            <ShoppingBag size={16} /> Commandes Clients ({clientOrders.length})
          </button>
          <button onClick={() => setActiveSubTab('plans')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'plans' ? 'bg-[#19222d] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Layers size={16} /> Abonnement & Forfaits
          </button>
          <button onClick={() => setActiveSubTab('settings')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'settings' ? 'bg-[#19222d] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Store size={16} /> Paramètres Boutique
          </button>
        </aside>

        {/* ================= CONTENU PRINCIPAL DE LA SECTION ================= */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* TAB 1 : VUE D'ENSEMBLE (KPIs) */}
          {activeSubTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border p-5 rounded-xl shadow-sm space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Ventes Globales</span>
                  <p className="text-2xl font-black font-mono text-slate-900">{totalSalesVolume},00 $</p>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">Volume Brut</span>
                </div>
                <div className="bg-white border p-5 rounded-xl shadow-sm space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Retenue Goobol (10%)</span>
                  <p className="text-2xl font-black font-mono text-amber-700">{totalCommissions},00 $</p>
                  <span className="text-[10px] text-slate-400 font-medium">Provision d'infrastructure</span>
                </div>
                <div className="bg-white border p-5 rounded-xl shadow-sm space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Valeur Stock Vitrine</span>
                  <p className="text-2xl font-black font-mono text-blue-600">{businessVolume},00 $</p>
                  <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">Catalogue Global</span>
                </div>
              </div>

              {/* Panneau d'alertes de rupture de stock */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <h3 className="text-xs font-black uppercase text-slate-800 mb-3">Alertes Logistiques de Stock</h3>
                <div className="space-y-2">
                  {myProducts.filter(p => p.stock <= 3).map(p => (
                    <div key={p.id} className="flex items-center justify-between bg-amber-50 border border-amber-200 p-3 rounded-lg text-xs font-semibold text-amber-900">
                      <div className="flex items-center gap-2">
                        <AlertCircle size={14} className="text-amber-600"/> 
                        <span>Stock critique détecté pour : <strong>{p.nom}</strong></span>
                      </div>
                      <span className="bg-amber-200 px-2 py-0.5 rounded font-mono">Restant : {p.stock} units</span>
                    </div>
                  ))}
                  {myProducts.filter(p => p.stock <= 3).length === 0 && (
                    <p className="text-xs text-slate-400">Tous vos stocks matériels sont opérationnels à Goma.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2 : GESTION DES ARTICLES CATALOGUES (CRUD COMPLET) */}
          {activeSubTab === 'products' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 animate-in fade-in duration-200">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <h2 className="text-sm font-black uppercase text-slate-800">Votre Catalogue en ligne</h2>
                  <p className="text-[11px] text-slate-400 font-medium">Ajoutez, éditez ou modifiez les fiches visibles à Goma.</p>
                </div>
                <button onClick={openAddModal} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all">
                  <Plus size={14}/> Nouvel Article
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-slate-600">
                  <thead className="bg-slate-50 text-[10px] uppercase font-black text-slate-400 border-b">
                    <tr>
                      <th className="py-3 px-3">Aperçu</th>
                      <th className="py-3 px-3">Nom de la Référence</th>
                      <th className="py-3 px-3">Catégorie</th>
                      <th className="py-3 px-3 font-mono">Prix Unitaire</th>
                      <th className="py-3 px-3 font-mono">Quantité</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {myProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/40">
                        <td className="py-3 px-3">
                          <img src={p.image_url} alt={p.nom} className="w-10 h-10 object-cover rounded-lg border bg-slate-50 p-0.5" />
                        </td>
                        <td className="py-3 px-3 font-bold text-slate-900">{p.nom}</td>
                        <td className="py-3 px-3"><span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 text-[11px]">{p.categorie}</span></td>
                        <td className="py-3 px-3 font-mono font-bold text-slate-900">{p.prix},00 $</td>
                        <td className="py-3 px-3 font-mono">
                          <span className={`px-2 py-0.5 rounded text-[11px] ${p.stock <= 3 ? 'bg-rose-50 text-rose-700 font-bold' : 'text-slate-800'}`}>{p.stock}</span>
                        </td>
                        <td className="py-3 px-3 text-right space-x-2">
                          <button onClick={() => openEditModal(p)} className="text-slate-500 hover:text-slate-900 inline-block"><Edit3 size={14}/></button>
                          <button onClick={() => handleDeleteProduct(p.id)} className="text-slate-400 hover:text-rose-600 inline-block"><Trash2 size={14}/></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3 : SUIVI DES COMMANDES CLIENTS REÇUES (LOGISTIQUE DE ROUTE) */}
          {activeSubTab === 'orders' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 animate-in fade-in duration-200">
              <h2 className="text-sm font-black uppercase text-slate-800 border-b pb-3">Commandes à acheminer</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left text-slate-600">
                  <thead className="bg-slate-50 text-[10px] uppercase font-black text-slate-400 border-b">
                    <tr>
                      <th className="py-3 px-3">ID Commande</th>
                      <th className="py-3 px-3">Client</th>
                      <th className="py-3 px-3">Matériels Commandés</th>
                      <th className="py-3 px-3 font-mono">Total Facturé</th>
                      <th className="py-3 px-3">Acheminement Logistique</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {clientOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/40">
                        <td className="py-3 px-3 font-mono font-bold text-slate-900">{order.id}</td>
                        <td className="py-3 px-3 font-semibold text-slate-800">{order.client}</td>
                        <td className="py-3 px-3 text-slate-500">{order.produit} <span className="text-slate-900 font-mono font-bold">x{order.qte}</span></td>
                        <td className="py-3 px-3 font-mono font-black text-slate-900">{order.total},00 $</td>
                        <td className="py-3 px-3">
                          <select 
                            value={order.statutLogistique} 
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className={`border rounded px-2 py-1 text-[11px] font-bold outline-none bg-white ${order.statutLogistique === 'Livré' ? 'border-emerald-200 text-emerald-800 bg-emerald-50' : 'border-amber-200 text-amber-800 bg-amber-50'}`}
                          >
                            <option value="En préparation">En préparation</option>
                            <option value="En transit">En transit</option>
                            <option value="Livré">Mis à disposition / Livré</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4 : ABONNEMENT ET COMPTES VENDEURS */}
          {activeSubTab === 'plans' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="bg-white border p-5 rounded-xl shadow-sm border-l-4 border-l-emerald-600 flex justify-between items-center">
                <div className="space-y-0.5 text-xs">
                  <span className="text-[10px] uppercase font-black text-slate-400">Niveau d'authenticité</span>
                  <p className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase">
                    Compte Professionnel ({currentPlan})
                  </p>
                  <p className="text-slate-500 font-medium">Votre badge <strong className="text-emerald-600">Certifié Goobol</strong> est actif sur toutes vos fiches de Goma.</p>
                </div>
                <ShieldCheck className="text-emerald-600" size={28} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Forfait Standard */}
                <div className="bg-white border rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-1 text-xs">
                    <h4 className="font-black text-slate-800 text-sm">Forfait Standard</h4>
                    <p className="font-mono text-gray-500">15$ / mois</p>
                    <p className="text-slate-400 pt-1">Indexation de base sans mise en avant algorithmique.</p>
                  </div>
                  <button onClick={() => handleUpgradePlan('standard')} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 rounded-lg text-xs transition-colors">Basculer</button>
                </div>

                {/* Forfait Pro */}
                <div className="bg-white border border-emerald-200 rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4 relative">
                  <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[9px] font-black uppercase px-2.5 py-0.5 rounded-bl-lg">Actif</span>
                  <div className="space-y-1 text-xs">
                    <h4 className="font-black text-emerald-800 text-sm">Forfait Pro / Certifié</h4>
                    <p className="font-mono text-emerald-600">45$ / mois</p>
                    <p className="text-slate-500 pt-1">Badge d'authenticité vert visible et support technique direct.</p>
                  </div>
                  <button disabled className="w-full bg-emerald-50 text-emerald-700 font-bold py-2 rounded-lg text-xs cursor-not-allowed">Abonnement actif</button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5 : PARAMETRES GENERAL DE LA BOUTIQUE */}
          {activeSubTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 text-xs font-medium">
                <h2 className="text-sm font-black uppercase text-slate-800 border-b pb-3">Profil Commercial</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 mb-1 font-bold">Nom de la boutique *</label>
                    <input required type="text" value={shopProfile.nom} onChange={(e) => setShopProfile({...shopProfile, nom: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm font-bold text-slate-800 outline-none focus:ring-1 focus:ring-slate-900"/>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1 font-bold">Numéro Professionnel *</label>
                    <input required type="text" value={shopProfile.telephone} onChange={(e) => setShopProfile({...shopProfile, telephone: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm font-mono outline-none focus:ring-1 focus:ring-slate-900"/>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-slate-500 mb-1 font-bold">Adresse physique (Goma) *</label>
                    <div className="relative">
                      <MapPin size={14} className="absolute left-3 top-2.5 text-slate-400" />
                      <input required type="text" value={shopProfile.adresse} onChange={(e) => setShopProfile({...shopProfile, adresse: e.target.value})} className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:ring-1 focus:ring-slate-900"/>
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-slate-500 mb-1 font-bold">Description de la boutique</label>
                    <textarea rows="3" value={shopProfile.description} onChange={(e) => setShopProfile({...shopProfile, description: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-slate-900"></textarea>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <button type="submit" className="bg-[#19222d] hover:bg-slate-800 text-white font-bold px-6 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-colors">
                    <Save size={14}/> Enregistrer les paramètres
                  </button>
                </div>
              </form>

              {/* SECTION BONUS : PERSONNALISATION DE LA CHARTE DE COULEURS */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-3">
                <div className="flex items-center gap-2"><Palette size={18}/><h3 className="text-xs font-black uppercase text-slate-800">Personnaliser l'apparence de la console</h3></div>
                <p className="text-[11px] text-gray-500">Modifiez la couleur d'accentuation des widgets de gestion pour l'adapter à l'identité visuelle de votre entreprise.</p>
                <div className="flex gap-2 pt-2">
                  {['slate', 'blue', 'orange', 'emerald'].map((col) => (
                    <button 
                      key={col} 
                      onClick={() => setThemeColor(col)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform capitalize text-[9px] font-black flex items-center justify-center ${
                        col === 'blue' ? 'bg-[#1a56db] text-white' : col === 'orange' ? 'bg-[#e47911] text-white' : col === 'emerald' ? 'bg-[#057a55] text-white' : 'bg-[#19222d] text-white'
                      } ${themeColor === col ? 'scale-110 border-black ring-2 ring-offset-2 ring-slate-400' : 'border-transparent'}`}
                    >
                      {col[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ================= MODALE CRUD : FORMULAIRE PROD ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border shadow-xl w-full max-w-md p-6 space-y-4 relative animate-in zoom-in-95 duration-200 text-xs font-medium">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={18}/></button>
            
            <div>
              <h3 className="text-sm font-black uppercase text-slate-900">{editingProduct ? "Modifier la référence" : "Ajouter un produit au catalogue"}</h3>
              <p className="text-slate-400 text-[11px]">Synchronisez votre fiche d'article directement en boutique.</p>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-3.5">
              <div>
                <label className="block text-slate-500 mb-1">Désignation de la fiche *</label>
                <input required type="text" value={productForm.nom} onChange={(e) => setProductForm({...productForm, nom: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-slate-900" placeholder="Ex: Batterie Lithium 200Ah"/>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 mb-1 font-mono">Prix de Vente ($) *</label>
                  <input required type="number" value={productForm.prix} onChange={(e) => setProductForm({...productForm, prix: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm font-mono outline-none focus:ring-1 focus:ring-slate-900" placeholder="Ex: 850"/>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1 font-mono">Stock d'Entrée *</label>
                  <input required type="number" value={productForm.stock} onChange={(e) => setProductForm({...productForm, stock: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm font-mono outline-none focus:ring-1 focus:ring-slate-900" placeholder="Ex: 5"/>
                </div>
              </div>
              <div>
                <label className="block text-slate-500 mb-1">Catégorie Matériel *</label>
                <select value={productForm.categorie} onChange={(e) => setProductForm({...productForm, categorie: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm bg-white outline-none">
                  <option value="Énergie">Énergie & Solaire</option>
                  <option value="Électronique">Électronique</option>
                  <option value="Informatique">Informatique</option>
                </select>
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="border px-4 py-2 rounded-xl hover:bg-slate-50 text-slate-600 font-bold">Annuler</button>
                <button type="submit" className="bg-[#19222d] hover:bg-slate-800 text-white font-bold px-5 py-2 rounded-xl shadow-sm">Valider la fiche</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}