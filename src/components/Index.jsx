import React, { useState, useEffect } from 'react';
import { 
  Search, ShoppingCart, User, MapPin, Menu, ChevronDown, 
  Star, ArrowRight, Tv, Smartphone, Laptop, ShieldCheck, 
  SlidersHorizontal, ArrowUpDown, ShieldAlert, Truck, 
  RefreshCw, CheckCircle2, Minus, Plus, Store, Info, 
  Lock, AlertCircle, HelpCircle, ArrowLeft, Trash2, 
  ShoppingBag, Save, Palette, LogIn
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function App() {
  // --- SYSTEME DE ROUTAGE INTERNE ---
  // Vues disponibles : 'home' | 'search' | 'detail' | 'cart' | 'checkout' | 'account' | 'login'
  const [currentView, setCurrentView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // --- ETAT GLOBAL DE L'ACHETEUR (SESSION SIMULÉE) ---
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    nom: "Mwami Mukingi Elisée",
    email: "elisee.mwami@goobol.com",
    telephone: "+243 971 234 567",
    adresse_defaut: "N° 14, Avenue de la Paix, Quartier Les Volcans, Goma",
    role: "client"
  });

  // --- CONFIGURATION API BACKEND ---
  const API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/index.php';
  const AUTH_API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/auth_api.php';

  // --- ETATS DE DONNÉES DE L'ACHETEUR ---
  const [products, setProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState("");

  // --- FILTRES DE RECHERCHE ACTIFS ---
  const [filterCategory, setFilterCategory] = useState('Tous');
  const [filterMaxPrice, setFilterMaxPrice] = useState(2000);
  const [filterRating, setFilterRating] = useState(0);
  const [filterPremium, setFilterPremium] = useState(false);
  const [sortBy, setSortBy] = useState('meilleurs');

  // --- ETAT DU FORMULAIRE DE CAISSE (CHECKOUT) ---
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Adresse, 2: Paiement
  const [shippingAddress, setShippingAddress] = useState({
    fullName: currentUser.nom,
    phone: currentUser.telephone,
    quartier: 'Les Volcans',
    avenue: 'Avenue de la Paix, N° 14',
    references: 'En face de l\'école primaire'
  });
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [mobileMoneyNum, setMobileMoneyNum] = useState(currentUser.telephone);
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);

  // --- CHARGEMENT DU CATALOGUE & DES COMMANDES CLIENTS ---
  useEffect(() => {
    loadCatalog();
    loadClientOrders();
  }, [currentUser]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 4000);
  };

  const loadCatalog = async () => {
    setLoading(true);
    try {
      const data = await apiFetch(`${API_URL}?action=get_all_products`);
      if (Array.isArray(data)) {
        setProducts(data);
        setSearchResults(data);
      } else {
        loadMockProducts();
      }
    } catch (err) {
      console.error("Échec du chargement du catalogue :", err.message);
      loadMockProducts();
    } finally {
      setLoading(false);
    }
  };

  const loadClientOrders = async () => {
    if (!currentUser) return;
    try {
      const data = await apiFetch(`${API_URL}?action=get_client_orders&client_id=${currentUser.id}`);
      if (Array.isArray(data)) {
        setOrders(data);
      } else {
        loadMockOrders();
      }
    } catch (err) {
      console.error("Échec du chargement des commandes :", err.message);
      loadMockOrders();
    }
  };

  const loadMockProducts = () => {
    const mock = [
      { id: 1, nom: "Générateur de Secours 5KVA - Diesel Silencieux Automatique", prix: 1200, stock: 4, categorie: "Énergie", image_url: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=400", nom_boutique: "Altech Énergie Sarl", plan_vendeur: "pro" },
      { id: 2, nom: "Panneau Solaire 400W Monocristallin Haute Efficacité", prix: 180, stock: 15, categorie: "Énergie", image_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400", nom_boutique: "Altech Énergie Sarl", plan_vendeur: "pro" },
      { id: 3, nom: "Convertisseur Pur Sinus 3000W - 24V à 220V", prix: 450, stock: 3, categorie: "Électronique", image_url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400", nom_boutique: "Kivu Tech Solution", plan_vendeur: "standard" },
      { id: 4, nom: "Ordinateur de Bureau Pro Core i7 - 16GB RAM - SSD 512GB", prix: 750, stock: 8, categorie: "Informatique", image_url: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400", nom_boutique: "Kivu Tech Solution", plan_vendeur: "standard" }
    ];
    setProducts(mock);
    setSearchResults(mock);
  };

  const loadMockOrders = () => {
    setOrders([
      {
        id: "GB-2026-10024",
        date: "15 Mai 2026",
        total: 1200,
        frais: 0,
        adresse: "N° 14, Avenue de la Paix, Goma",
        statut: "en-cours",
        etapeLogistique: 2,
        articles: [{ nom: "Générateur de Secours 5KVA", qte: 1, prix: 1200 }]
      }
    ]);
  };

  // --- ACTIONS DU PANIER (ADD, EDIT, DELETE) ---
  const addToCart = (product, qty = 1) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      const newQty = existing.quantite + qty;
      if (newQty > product.stock) {
        showToast(`Désolé, seulement ${product.stock} unités sont disponibles.`);
        return;
      }
      setCart(cart.map(item => item.id === product.id ? { ...item, quantite: newQty } : item));
    } else {
      setCart([...cart, { ...product, quantite: qty }]);
    }
    showToast(`${product.nom} a été ajouté au panier.`);
  };

  const updateCartQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const targetQty = item.quantite + change;
        if (targetQty >= 1 && targetQty <= item.stock) {
          return { ...item, quantite: targetQty };
        }
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
    showToast("Article retiré du panier.");
  };

  // --- SELECTION FICHE DETAIL DYNAMIQUE ---
  const viewProductDetail = async (id) => {
    setLoading(true);
    setSelectedProductId(id);
    try {
      const data = await apiFetch(`${API_URL}?action=get_product_detail&id=${id}`);
      if (data.success) {
        setSelectedProduct(data.product);
        setCurrentView('detail');
      } else {
        fallbackDetail(id);
      }
    } catch (err) {
      console.error("Échec du chargement du détail produit :", err.message);
      fallbackDetail(id);
    } finally {
      setLoading(false);
    }
  };

  const fallbackDetail = (id) => {
    const localProd = products.find(p => p.id === id);
    if (localProd) {
      setSelectedProduct({
        ...localProd,
        ancienPrix: localProd.prix * 1.15,
        rating: 5,
        description: "Ce matériel hautement recommandé répond aux besoins des structures professionnelles locales. Garantie d'exploitation et support d'ingénierie fournis directement à Goma.",
        caracteristiques: [
          { clé: "Origine", valeur: "Importation certifiée Goobol" },
          { clé: "Garantie technique", valeur: "12 Mois de conformité" },
          { clé: "Support", valeur: "Inclus dans la boutique" }
        ]
      });
      setCurrentView('detail');
    }
  };

  // --- RECHERCHE ET REORGANISATION DU CATALOGUE ---
  const executeSearch = (e) => {
    if (e) e.preventDefault();
    const query = searchQuery.toLowerCase();
    const matching = products.filter(p => 
      p.nom.toLowerCase().includes(query) || p.categorie.toLowerCase().includes(query)
    );
    setSearchResults(matching);
    setCurrentView('search');
  };

  // Filtrage cumulé côté React (Garantit une réactivité optimale du SI)
  const finalFilteredProducts = searchResults.filter(p => {
    const matchesCategory = filterCategory === 'Tous' || p.categorie === filterCategory;
    const matchesPrice = p.prix <= filterMaxPrice;
    const matchesRating = filterRating === 0 || (p.rating || 4) >= filterRating;
    const matchesPremium = !filterPremium || p.plan_vendeur === 'pro';
    return matchesCategory && matchesPrice && matchesRating && matchesPremium;
  }).sort((a, b) => {
    if (sortBy === 'prix-croissant') return a.prix - b.prix;
    if (sortBy === 'prix-decroissant') return b.prix - a.prix;
    return (b.rating || 5) - (a.rating || 5);
  });

  // Calculs financiers
  const subtotalCart = cart.reduce((acc, item) => acc + (item.prix * item.quantite), 0);
  const deliveryCost = subtotalCart > 1000 ? 0 : 15;
  const grandTotal = subtotalCart + deliveryCost;

  // --- ENREGISTREMENT ET ROUTAGE DE LA COMMANDE ---
  const executeOrderCheckout = async (e) => {
    e.preventDefault();
    setIsProcessingOrder(true);

    const payload = {
      id_client: currentUser.id,
      client_nom: currentUser.nom,
      montant_total: grandTotal,
      frais_logistique: deliveryCost,
      adresse_livraison: `${shippingAddress.avenue}, Quartier ${shippingAddress.quartier}, Goma`,
      telephone_contact: shippingAddress.phone,
      items: cart.map(item => ({
        id_produit: item.id,
        quantite: item.quantite,
        prix_unitaire: item.prix
      })),
      paiement: {
        operateur: paymentMethod,
        numero_telephone: mobileMoneyNum
      }
    };

    try {
      const data = await apiFetch(`${API_URL}?action=checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (data.success) {
        setLastPlacedOrder({ id: data.commande_id, total: grandTotal, adresse: payload.adresse_livraison });
        setCart([]);
        setCheckoutStep(3);
        loadClientOrders();
      } else {
        showToast(data.message || "Échec du paiement. Réessayez.");
        offlineOrderSim();
      }
    } catch (err) {
      console.error("Échec du checkout :", err.message);
      showToast(`Erreur de connexion : ${err.message}`);
      offlineOrderSim();
    } finally {
      setIsProcessingOrder(false);
    }
  };

  const offlineOrderSim = () => {
    const simId = `GB-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setLastPlacedOrder({ id: simId, total: grandTotal, adresse: `${shippingAddress.avenue}, ${shippingAddress.quartier}` });
    
    // Mettre à jour l'historique localement en mode Démo
    const newSimOrder = {
      id: simId,
      date: "Aujourd'hui",
      total: grandTotal,
      frais: deliveryCost,
      adresse: shippingAddress.avenue,
      statut: "en-cours",
      etapeLogistique: 1,
      articles: cart.map(item => ({ nom: item.nom, qte: item.quantite, prix: item.prix }))
    };
    setOrders([newSimOrder, ...orders]);
    setCart([]);
    setCheckoutStep(3);
    showToast("Achat complété localement (Simulation Démo)");
  };

  // Sauvegarde des informations de profil
  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch(`${AUTH_API_URL}?action=update_client_profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id_client: currentUser.id,
          telephone: currentUser.telephone,
          adresse_defaut: currentUser.adresse_defaut
        })
      });
      if (data.success) {
        showToast("Votre profil de sécurité Goobol a été mis à jour.");
      } else {
        showToast(data.message || "Échec de la mise à jour du profil.");
      }
    } catch (err) {
      console.error("Échec de la mise à jour du profil :", err.message);
      showToast(`Erreur de connexion : ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#eaeded] font-sans antialiased text-[#111]">
      
      {/* ALERTE NOTIFICATION VOLANTE (TOAST) */}
      {notification && (
        <div className="fixed bottom-5 right-5 bg-slate-900 border border-slate-800 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16} className="text-orange-400" /> {notification}
        </div>
      )}

      {/* ================= HEADER PRINCIPAL (BARRE DE RECHERCHE GOMA) ================= */}
      <header className="sticky top-0 z-50">
        <div className="bg-[#131921] px-4 py-2.5 flex items-center justify-between gap-4 h-14">
          
          {/* Logo */}
          <button onClick={() => { setCurrentView('home'); setSearchQuery(''); setSearchResults(products); }} className="flex items-baseline border border-transparent hover:border-white p-1 rounded-sm transition-all outline-none">
            <span className="text-2xl font-black text-white tracking-tighter">goobol</span>
            <span className="text-xs font-bold text-orange-400 ml-0.5">.com</span>
          </button>

          {/* Localisation Nord-Kivu */}
          <div className="hidden lg:flex items-center gap-1.5 text-white border border-transparent hover:border-white p-1 rounded-sm cursor-pointer" onClick={() => setCurrentView('account')}>
            <MapPin size={16} className="text-gray-300" />
            <div className="text-xs">
              <span className="text-gray-400 block text-[10px] leading-none">Livrer à</span>
              <span className="font-black">Goma, RDC</span>
            </div>
          </div>

          {/* BARRE DE RECHERCHE PRINCIPALE */}
          <form onSubmit={executeSearch} className="flex-1 max-w-2xl flex items-center h-10 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-500 bg-white shadow-inner">
            <select className="bg-gray-100 hover:bg-gray-200 text-xs text-gray-600 px-3 h-full border-r border-gray-300 outline-none cursor-pointer hidden md:block">
              <option>Tous nos matériels</option>
              <option>Énergie & Solaire</option>
              <option>Électronique</option>
              <option>Informatique</option>
            </select>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Chercher un générateur, panneau solaire, convertisseur ou accessoire à Goma..." 
              className="w-full px-4 text-xs outline-none h-full text-black placeholder-gray-400"
            />
            <button type="submit" className="bg-orange-400 hover:bg-orange-500 text-[#131921] px-6 h-full flex items-center justify-center transition-colors">
              <Search size={18} className="stroke-[2.5]" />
            </button>
          </form>

          {/* CONTROLE DES COMPTES ET PANIER */}
          <div className="flex items-center gap-3 text-white">
            
            <button onClick={() => setCurrentView('account')} className="text-left p-1.5 border border-transparent hover:border-white rounded-sm text-xs flex flex-col justify-center">
              <span className="text-gray-400 text-[10px] leading-none">Espace Client</span>
              <span className="font-black flex items-center gap-0.5">{currentUser.nom.split(' ')[0]} <ChevronDown size={11}/></span>
            </button>

            <button onClick={() => setCurrentView('cart')} className="p-1.5 border border-transparent hover:border-white rounded-sm flex items-center gap-1 h-11 relative outline-none">
              <div className="relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-orange-500 text-slate-900 rounded-full text-[10px] px-1.5 font-black">{cart.reduce((a, item) => a + item.quantite, 0)}</span>
              </div>
              <span className="text-xs font-black self-end mb-1 hidden sm:block">Panier</span>
            </button>

          </div>
        </div>

        {/* SUBNAV DE NAVIGATION ET DE COOPÉRATION */}
        <div className="bg-[#232f3e] px-4 py-2 flex items-center justify-between text-white text-xs font-bold shadow-md">
          <div className="flex items-center gap-4">
            <button onClick={() => { setCurrentView('home'); setSearchQuery(''); setSearchResults(products); }} className="hover:text-orange-400 flex items-center gap-1"><Menu size={14}/> Toutes nos offres</button>
            <span className="cursor-pointer hover:text-orange-400" onClick={() => { setFilterCategory('Énergie'); executeSearch(); }}>Énergie solaire</span>
            <span className="cursor-pointer hover:text-orange-400" onClick={() => { setFilterCategory('Informatique'); executeSearch(); }}>Informatique</span>
          </div>
          <div className="text-orange-400 text-[11px] font-black tracking-wide uppercase hidden sm:block">
            Système transactionnel de distribution unifié
          </div>
        </div>
      </header>

      {/* ================= CONTENU PRINCIPAL DYNAMIQUE ================= */}
      
      {/* 1. VUE DE LA PAGE D'ACCUEIL CLIENT ('home') */}
      {currentView === 'home' && (
        <div className="animate-in fade-in duration-300">
          
          {/* BANNIÈRE PROMOTIONNELLE DE LA LOGISTIQUE DE GOMA */}
          <div className="relative w-full h-80 bg-gradient-to-r from-slate-900 to-slate-800 flex items-center justify-start overflow-hidden shadow-inner">
            <div className="absolute inset-0 opacity-45 mix-blend-multiply bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200')" }}></div>
            <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#eaeded] to-transparent z-10"></div>
            
            <div className="max-w-xl text-white space-y-3 px-6 md:px-12 z-20">
              <span className="bg-orange-500 text-slate-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shadow">Importation & Solaire Goma</span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">Vérification de conformité et Logistique garantie</h2>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Commandez vos générateurs solaires et batteries industrielles auprès de revendeurs certifiés et de confiance.</p>
            </div>
          </div>

          <main className="max-w-7xl mx-auto px-4 -mt-20 relative z-20 space-y-6 pb-16">
            
            {/* Grille des catégories style Amazon */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { titre: "Énergie & Panneaux", desc: "Solutions solaires d'autonomie", icone: <Tv className="text-orange-500" size={24}/>, cat: "Énergie" },
                { titre: "Informatique & Tech", desc: "Ordinateurs et fiches de calcul", icone: <Laptop className="text-blue-500" size={24}/>, cat: "Informatique" },
                { titre: "Électronique Pro", desc: "Convertisseurs et onduleurs", icone: <Smartphone className="text-purple-500" size={24}/>, cat: "Électronique" },
                { titre: "Commerçants Certifiés", desc: "Forfaits professionnels garantis", icone: <ShieldCheck className="text-emerald-500" size={24}/>, cat: "Tous" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl shadow border flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-sm text-gray-900 mb-2">{item.titre}</h3>
                    <div className="w-full h-24 bg-gray-50 border rounded-lg flex items-center justify-center mb-2">{item.icone}</div>
                    <p className="text-xs text-gray-500 leading-normal font-medium">{item.desc}</p>
                  </div>
                  <button 
                    onClick={() => { setFilterCategory(item.cat); executeSearch(); }}
                    className="text-xs text-[#0066c0] font-bold hover:text-orange-500 transition-colors flex items-center gap-1 mt-4 text-left"
                  >
                    Explorer la gamme <ArrowRight size={12}/>
                  </button>
                </div>
              ))}
            </div>

            {/* Vitrine des articles populaires */}
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200 space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-800 border-b pb-2">Les Produits Phares de la Plateforme</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((p) => (
                  <div key={p.id} className="bg-white border rounded-xl p-3 flex flex-col justify-between hover:shadow-md transition-all relative group">
                    {p.plan_vendeur === 'pro' && (
                      <span className="absolute top-2 left-2 z-10 bg-emerald-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow">Certifié</span>
                    )}
                    <div className="w-full h-36 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center p-2 border">
                      <img src={p.image_url} alt={p.nom} className="object-contain h-full" />
                    </div>
                    <div className="pt-3 space-y-1">
                      <h4 className="text-xs font-bold text-gray-800 line-clamp-2 min-h-8 leading-tight">{p.nom}</h4>
                      <p className="text-[10px] text-gray-400 font-bold">Vendu par : <span className="text-[#0066c0]">{p.nom_boutique}</span></p>
                      
                      <div className="pt-2 flex items-baseline justify-between">
                        <span className="text-base font-black font-mono">{p.prix},00 $</span>
                        <button 
                          onClick={() => addToCart(p, 1)}
                          className="bg-orange-400 hover:bg-orange-500 text-[#131921] font-bold text-[10px] px-3 py-1 rounded transition-colors"
                        >
                          + Ajouter
                        </button>
                      </div>
                      <button 
                        onClick={() => viewProductDetail(p.id)}
                        className="text-[10px] text-gray-400 font-bold hover:underline block text-left pt-1 w-full"
                      >
                        Consulter la fiche technique
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </main>
        </div>
      )}

      {/* 2. VUE RECHERCHE AVEC FILTRAGE DE GOMA ('search') */}
      {currentView === 'search' && (
        <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6 animate-in fade-in duration-200">
          
          {/* Menu de filtres à gauche */}
          <aside className="w-64 bg-white p-5 border rounded-xl shadow-sm space-y-6 h-fit hidden lg:block">
            <h3 className="font-black text-xs uppercase text-gray-500 flex items-center gap-1.5 pb-2 border-b"><SlidersHorizontal size={14}/> Affiner la recherche</h3>
            
            {/* Filtre Catégories */}
            <div className="space-y-2 text-xs">
              <h4 className="font-extrabold text-gray-800 uppercase tracking-wider text-[10px]">Catégories</h4>
              {['Tous', 'Énergie', 'Électronique', 'Informatique'].map(cat => (
                <label key={cat} className="flex items-center gap-2 font-medium text-gray-600 cursor-pointer hover:text-orange-500">
                  <input type="radio" checked={filterCategory === cat} onChange={() => setFilterCategory(cat)} className="accent-orange-500" />
                  {cat}
                </label>
              ))}
            </div>

            {/* Filtre Certification Forfait Pro */}
            <div className="pt-4 border-t space-y-2 text-xs">
              <h4 className="font-extrabold text-gray-800 uppercase tracking-wider text-[10px]">Confiance & Certification</h4>
              <label className="flex items-start gap-2 font-medium text-gray-600 cursor-pointer hover:text-emerald-700">
                <input type="checkbox" checked={filterPremium} onChange={(e) => setFilterPremium(e.target.checked)} className="accent-emerald-600 mt-0.5" />
                <span className="text-emerald-600 font-bold flex items-center gap-1"><ShieldCheck size={14}/> Vendeurs Certifiés</span>
              </label>
            </div>

            {/* Filtre Prix Glissant */}
            <div className="pt-4 border-t space-y-2 text-xs">
              <div className="flex justify-between font-extrabold text-gray-800 uppercase tracking-wider text-[10px]">
                <span>Budget Maximum</span>
                <span className="text-[#0066c0] font-mono">{filterMaxPrice} $</span>
              </div>
              <input type="range" min="100" max="2000" step="50" value={filterMaxPrice} onChange={(e) => setFilterMaxPrice(Number(e.target.value))} className="w-full accent-orange-500 cursor-pointer h-1 bg-gray-100 rounded-lg appearance-none" />
            </div>
          </aside>

          {/* Grille d'affichage des résultats à droite */}
          <div className="flex-1 space-y-4">
            <div className="bg-white p-3 border rounded-xl flex justify-between items-center text-xs font-semibold text-gray-600">
              <p>{finalFilteredProducts.length} articles correspondent à vos critères.</p>
              <div className="flex items-center gap-1.5">
                <ArrowUpDown size={14}/>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-white border p-1 rounded font-bold text-gray-800 cursor-pointer outline-none">
                  <option value="meilleurs">Meilleures évaluations</option>
                  <option value="prix-croissant">Prix croissant</option>
                  <option value="prix-decroissant">Prix décroissant</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {finalFilteredProducts.map((p) => (
                <div key={p.id} className="bg-white border rounded-xl p-4 flex flex-col justify-between hover:shadow shadow-sm group">
                  <div className="w-full h-40 bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center p-2 border relative">
                    <img src={p.image_url} alt={p.nom} className="object-contain h-full" />
                    {p.plan_vendeur === 'pro' && (
                      <span className="absolute top-2 right-2 bg-emerald-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow">Certifié</span>
                    )}
                  </div>
                  <div className="pt-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase font-mono">{p.categorie}</span>
                      <h4 onClick={() => viewProductDetail(p.id)} className="text-xs font-bold text-gray-800 line-clamp-2 leading-snug cursor-pointer hover:text-[#0066c0] transition-colors">{p.nom}</h4>
                    </div>
                    <div className="pt-3 border-t flex items-baseline justify-between">
                      <span className="text-sm font-black font-mono">{p.prix},00 $</span>
                      <button onClick={() => addToCart(p, 1)} className="bg-orange-400 hover:bg-orange-500 text-slate-900 font-bold text-xs px-4 py-1.5 rounded transition-all">Sélectionner</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 3. VUE DE LA FICHE DÉTAIL PRODUIT ('detail') */}
      {currentView === 'detail' && selectedProduct && (
        <div className="max-w-7xl mx-auto px-4 py-8 bg-white border rounded-2xl shadow-sm mt-6 mb-12 animate-in zoom-in-95 duration-200">
          <button onClick={() => setCurrentView('home')} className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1 mb-6 outline-none">
            <ArrowLeft size={14}/> Retour à la vitrine
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Galerie images */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-gray-50 border rounded-2xl p-6 flex items-center justify-center h-80 overflow-hidden">
                <img src={selectedProduct.image_url} alt={selectedProduct.nom} className="object-contain h-full" />
              </div>
            </div>

            {/* Description et spécifications */}
            <div className="lg:col-span-4 space-y-4">
              <h1 className="text-lg md:text-xl font-bold leading-tight text-gray-900">{selectedProduct.nom}</h1>
              
              <div className="flex items-center gap-2 text-xs">
                <div className="flex text-orange-400"><Star size={12} fill="currentColor"/> <Star size={12} fill="currentColor"/> <Star size={12} fill="currentColor"/> <Star size={12} fill="currentColor"/> <Star size={12} fill="currentColor"/></div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500 font-semibold font-mono">ID: {selectedProduct.id}</span>
              </div>

              <div className="bg-slate-50 border p-4 rounded-xl flex items-start gap-2.5">
                <Store className="text-slate-400 mt-0.5" size={16}/>
                <div className="text-xs space-y-0.5">
                  <p className="text-[10px] text-gray-400 uppercase font-black">Marchand Partenaire</p>
                  <p className="font-bold text-gray-900">{selectedProduct.nom_boutique}</p>
                  {selectedProduct.plan_vendeur === 'pro' && <p className="text-emerald-600 font-bold flex items-center gap-0.5 text-[10px]"><ShieldCheck size={12}/> Vendeur certifié Goobol</p>}
                </div>
              </div>

              <div className="text-xs space-y-2 text-gray-600 leading-relaxed">
                <h3 className="font-bold text-gray-800">Présentation :</h3>
                <p>{selectedProduct.description}</p>
              </div>
            </div>

            {/* Bloc d'achat de droite */}
            <div className="lg:col-span-3 bg-white border rounded-2xl p-5 shadow-sm space-y-4 sticky top-20">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black font-mono">{selectedProduct.prix},00</span>
                <span className="text-sm font-bold">$</span>
              </div>

              <p className="text-emerald-700 text-xs font-bold flex items-center gap-1"><CheckCircle2 size={14}/> Disponible en magasin.</p>

              <button 
                onClick={() => addToCart(selectedProduct, 1)}
                className="w-full bg-orange-400 hover:bg-orange-500 text-[#131921] font-bold py-2.5 rounded-xl shadow-sm transition-all text-xs flex items-center justify-center gap-1.5"
              >
                <ShoppingCart size={14}/> Ajouter au panier
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 4. VUE DU PANIER ACHETEUR ('cart') */}
      {currentView === 'cart' && (
        <div className="max-w-7xl mx-auto px-4 py-8 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            <div className="lg:col-span-9 bg-white p-6 rounded-2xl border shadow-sm space-y-6">
              <h1 className="text-lg font-black text-gray-900 border-b pb-4">Panier d'achats</h1>

              {cart.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4 justify-between items-start">
                      <div className="flex gap-4">
                        <img src={item.image_url} alt={item.nom} className="w-16 h-16 object-contain rounded border p-1 shrink-0 bg-white" />
                        <div className="space-y-1 text-xs">
                          <h4 className="font-bold text-gray-900">{item.nom}</h4>
                          <p className="text-[10px] text-gray-400 font-bold">Boutique : {item.nom_boutique}</p>
                          <div className="flex items-center gap-3 pt-1">
                            <div className="flex items-center bg-gray-50 border rounded h-6 overflow-hidden">
                              <button onClick={() => updateCartQuantity(item.id, -1)} className="px-2 h-full hover:bg-gray-200"><Minus size={10}/></button>
                              <span className="px-3 text-xs font-bold font-mono">{item.quantite}</span>
                              <button onClick={() => updateCartQuantity(item.id, 1)} className="px-2 h-full hover:bg-gray-200"><Plus size={10}/></button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-rose-600 font-bold text-[10px] flex items-center gap-0.5"><Trash2 size={12}/> Retirer</button>
                          </div>
                        </div>
                      </div>
                      <span className="font-mono font-black text-sm text-gray-900">{item.prix * item.quantite},00 $</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <ShoppingBag className="mx-auto text-gray-300" size={40}/>
                  <p className="text-xs text-gray-400">Votre panier Goobol est vide pour le moment.</p>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <aside className="lg:col-span-3 bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                <h3 className="text-xs font-black uppercase text-gray-500 border-b pb-2">Résumé</h3>
                <div className="flex justify-between text-xs font-medium text-gray-600">
                  <span>Sous-total :</span>
                  <span className="font-mono text-gray-900 font-bold">{subtotalCart},00 $</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-gray-600 border-b pb-3">
                  <span>Logistique :</span>
                  <span className="font-mono text-gray-900 font-bold">{deliveryCost === 0 ? "Gratuit" : `${deliveryCost},00 $`}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2">
                  <span className="text-xs font-bold text-gray-900">Total :</span>
                  <span className="text-lg font-black font-mono text-gray-900">{grandTotal},00 $</span>
                </div>
                <button 
                  onClick={() => { setCheckoutStep(1); setCurrentView('checkout'); }}
                  className="w-full bg-orange-400 hover:bg-orange-500 text-slate-900 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  Passer au paiement <ArrowRight size={14}/>
                </button>
              </aside>
            )}

          </div>
        </div>
      )}

      {/* 5. VUE DU PASSAGE DE LA COMMANDE ET DES TRANSFERTS CAISSE ('checkout') */}
      {currentView === 'checkout' && (
        <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in duration-200">
          
          {checkoutStep < 3 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              <div className="lg:col-span-8 space-y-4">
                {/* ETAPE 1 : ADRESSE */}
                <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4 text-xs font-medium">
                  <h2 className="text-xs font-black uppercase text-gray-800 border-b pb-2 flex items-center gap-1.5"><MapPin size={14}/> 1. Adresse de transit à Goma</h2>
                  {checkoutStep === 1 ? (
                    <form onSubmit={(e) => { e.preventDefault(); setCheckoutStep(2); }} className="space-y-3">
                      <div>
                        <label className="block text-gray-500 mb-0.5">Destinataire *</label>
                        <input required type="text" value={shippingAddress.fullName} onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm outline-none"/>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-gray-500 mb-0.5">Quartier *</label>
                          <select value={shippingAddress.quartier} onChange={(e) => setShippingAddress({...shippingAddress, quartier: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm bg-white outline-none">
                            <option value="Les Volcans">Les Volcans</option>
                            <option value="Himbi">Himbi</option>
                            <option value="Kyeshero">Kyeshero</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-gray-500 mb-0.5">Téléphone *</label>
                          <input required type="tel" value={shippingAddress.phone} onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm font-mono outline-none"/>
                        </div>
                      </div>
                      <div>
                        <label className="block text-gray-500 mb-0.5">Avenue et Numéro *</label>
                        <input required type="text" value={shippingAddress.avenue} onChange={(e) => setShippingAddress({...shippingAddress, avenue: e.target.value})} className="w-full border rounded-lg px-3 py-1.5 text-sm outline-none"/>
                      </div>
                      <button type="submit" className="bg-orange-400 hover:bg-orange-500 text-slate-900 font-bold px-5 py-1.5 rounded-lg">Enregistrer l'adresse</button>
                    </form>
                  ) : (
                    <p className="text-gray-600 pl-5">{shippingAddress.fullName} — {shippingAddress.avenue}, Q. {shippingAddress.quartier}. (Tél: {shippingAddress.phone})</p>
                  )}
                </div>

                {/* ETAPE 2 : PAIEMENT */}
                <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4 text-xs font-medium">
                  <h2 className="text-xs font-black uppercase text-gray-800 border-b pb-2 flex items-center gap-1.5"><Lock size={14}/> 2. Module de facturation sécurisé</h2>
                  {checkoutStep === 2 && (
                    <form onSubmit={executeOrderCheckout} className="space-y-4">
                      <div className="flex gap-4">
                        <label className={`border p-3 rounded-xl flex-1 cursor-pointer flex justify-between items-center ${paymentMethod === 'mpesa' ? 'border-orange-500 bg-orange-50/20' : ''}`}>
                          <span className="font-bold text-red-600">M-PESA (Vodacom)</span>
                          <input type="radio" checked={paymentMethod === 'mpesa'} onChange={() => setPaymentMethod('mpesa')} />
                        </label>
                        <label className={`border p-3 rounded-xl flex-1 cursor-pointer flex justify-between items-center ${paymentMethod === 'airtel' ? 'border-orange-500 bg-orange-50/20' : ''}`}>
                          <span className="font-bold text-rose-600">AIRTEL MONEY</span>
                          <input type="radio" checked={paymentMethod === 'airtel'} onChange={() => setPaymentMethod('airtel')} />
                        </label>
                      </div>

                      <div className="bg-slate-50 border p-4 rounded-xl space-y-3">
                        <p className="text-gray-500 leading-normal">Une invite STK Push de déduction immédiate s'ouvrira sur le téléphone ci-dessous :</p>
                        <div>
                          <label className="block text-gray-400 mb-1">Numéro Mobile Money *</label>
                          <input required type="text" value={mobileMoneyNum} onChange={(e) => setMobileMoneyNum(e.target.value)} className="border rounded-lg px-3 py-2 text-sm outline-none font-mono bg-white w-full max-w-xs" />
                        </div>
                      </div>

                      <button type="submit" disabled={isProcessingOrder} className="bg-orange-400 hover:bg-orange-500 text-[#131921] font-black text-xs px-6 py-2.5 rounded-xl shadow">
                        {isProcessingOrder ? "Acheminement de la requête Push..." : `Régler ${grandTotal},00 $`}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Récapitulatif à droite */}
              <aside className="lg:col-span-4 bg-white p-5 rounded-2xl border shadow-sm space-y-3">
                <h3 className="text-xs font-black uppercase text-gray-500 border-b pb-2">Récapitulatif</h3>
                <div className="flex justify-between text-xs font-medium text-gray-600 font-mono">
                  <span>Panier :</span><span>{subtotalCart},00 $</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-gray-600 font-mono border-b pb-2">
                  <span>Logistique :</span><span>{deliveryCost === 0 ? "Gratuit" : `${deliveryCost},00 $`}</span>
                </div>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-xs font-bold text-gray-900">Total :</span>
                  <span className="text-lg font-black font-mono text-gray-900">{grandTotal},00 $</span>
                </div>
              </aside>

            </div>
          ) : (
            // ECRAN DE SUCCÈS
            <div className="max-w-md mx-auto bg-white border rounded-2xl p-8 text-center shadow-lg space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto"><CheckCircle2 size={30}/></div>
              <h2 className="text-lg font-black text-gray-900">Achat complété !</h2>
              <p className="text-xs text-gray-500 leading-normal">Le paiement Mobile Money a été approuvé. L'ordre de transit a été transmis à la boutique.</p>
              
              {lastPlacedOrder && (
                <div className="bg-gray-50 p-3 rounded-xl border text-left text-[11px] font-mono text-gray-600 space-y-1">
                  <div>Commande : {lastPlacedOrder.id}</div>
                  <div>Montant : {lastPlacedOrder.total},00 $</div>
                  <div>Livraison : {lastPlacedOrder.adresse}</div>
                </div>
              )}
              <button onClick={() => { setCurrentView('account'); setCheckoutStep(1); }} className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2 rounded-xl">Suivre ma commande</button>
            </div>
          )}

        </div>
      )}

      {/* 6. VUE DE L'ESPACE COMPTE / SUIVI LOGISTIQUE ('account') */}
      {currentView === 'account' && (
        <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Menu profil */}
            <aside className="lg:col-span-3 bg-white p-4 border rounded-2xl shadow-sm space-y-2 text-xs font-bold text-gray-600 h-fit">
              <span className="text-[10px] uppercase font-black text-gray-400 px-3 block mb-1">Votre espace</span>
              <div className="p-3 bg-slate-50 border rounded-xl mb-4 font-semibold">
                <p className="text-[10px] text-gray-400">Acheteur unifié</p>
                <p className="text-sm font-bold text-gray-900 leading-tight">{currentUser.nom}</p>
              </div>
            </aside>

            {/* Historique et Graphe de livraison */}
            <main className="lg:col-span-9 bg-white p-6 border rounded-2xl shadow-sm space-y-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-gray-800 border-b pb-3">Suivi logistique de vos colis</h2>
              
              {orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map((o) => (
                    <div key={o.id} className="border rounded-xl overflow-hidden bg-white shadow-sm text-xs">
                      <div className="bg-gray-50 p-3 border-b flex justify-between items-baseline font-mono text-gray-500 font-semibold">
                        <div>Commande : <span className="text-gray-900 font-bold">{o.id}</span></div>
                        <div>Total : <span className="text-gray-900 font-black">{o.total},00 $</span></div>
                      </div>

                      <div className="p-4 space-y-4">
                        <div className="divide-y">
                          {o.articles.map((art, idx) => (
                            <p key={idx} className="py-1 text-gray-600 font-semibold"><span className="text-orange-500 font-mono">x{art.qte}</span> {art.nom}</p>
                          ))}
                        </div>

                        {/* GRAPHE LOGISTIQUE */}
                        <div className="pt-2 border-t space-y-3">
                          <p className="text-[10px] uppercase font-black text-gray-400">Positionnement en transit à Goma :</p>
                          <div className="relative w-full flex justify-between items-center text-[10px] font-bold text-gray-400">
                            <div className="absolute top-1.5 inset-x-0 h-1 bg-gray-100 -z-10 rounded-full"></div>
                            <div className="absolute top-1.5 left-0 h-1 bg-orange-400 -z-10 rounded-full transition-all" style={{ width: o.etapeLogistique === 1 ? '0%' : o.etapeLogistique === 2 ? '50%' : '100%' }}></div>

                            <div className="flex flex-col items-center gap-1 bg-white px-2">
                              <Info size={14} className={o.etapeLogistique >= 1 ? "text-orange-500" : "text-gray-300"}/>
                              <span className={o.etapeLogistique >= 1 ? "text-gray-900" : ""}>Validation SI</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 bg-white px-2">
                              <Truck size={14} className={o.etapeLogistique >= 2 ? "text-orange-500" : "text-gray-300"}/>
                              <span className={o.etapeLogistique >= 2 ? "text-gray-900" : ""}>En transit</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 bg-white px-2">
                              <CheckCircle2 size={14} className={o.etapeLogistique >= 3 ? "text-emerald-600" : "text-gray-300"}/>
                              <span className={o.etapeLogistique >= 3 ? "text-emerald-700 font-black" : ""}>Dispo comptoir</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 py-6 text-center">Aucun achat répertorié pour le moment.</p>
              )}
            </main>

          </div>
        </div>
      )}

      {/* ================= PIED DE PAGE ================= */}
      <footer className="bg-[#131921] text-gray-400 text-center py-6 text-[11px] font-medium border-t border-slate-900 mt-20">
        &copy; 2026 Goobol.com, Inc. ou ses filiales — Application de Gestion de Code et d'Acheminement Logistique.
      </footer>

    </div>
  );
}