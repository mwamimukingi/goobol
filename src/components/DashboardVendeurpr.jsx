import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, Package, Tag, MessageSquare, 
  LogOut, CheckCircle, TrendingUp, DollarSign, 
  ShoppingBag, PlusCircle, AlertTriangle, Info,
  Search, SlidersHorizontal, Eye, Edit3, Trash2, 
  Layers, QrCode, BarChart3, HelpCircle
} from 'lucide-react';

export default function DashboardVendeur() {
  const [vendor, setVendor] = useState({ nom: "Ma Boutique", code_plan: "standard", id_user: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('vue-ensemble');
  
  // États pour la recherche et les filtres
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Tous');

  // Données fictives structurées exactement comme tes maquettes de gestion d'actifs
  const [products, setProducts] = useState([
    { id: "PRD-001", nom: "Générateur de Secours 5KVA", categorie: "Électronique", stock: 4, prix: 1200, statut: "Actif", garantie: "01 Mar, 2027" },
    { id: "PRD-002", nom: "Ordinateur de Bureau Pro i7", categorie: "Informatique", stock: 12, prix: 750, statut: "Actif", garantie: "01 Sep, 2028" },
    { id: "PRD-003", nom: "Réfrigérateur Industriel 14-ft", categorie: "Électroménager", stock: 2, prix: 1600, statut: "En Rupture", garantie: "15 Juil, 2026" },
    { id: "PRD-004", nom: "Panneau Solaire 400W Monocristallin", categorie: "Énergie", stock: 25, prix: 180, statut: "Actif", garantie: "20 Jan, 2030" }
  ]);

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (session) {
      try {
        const userData = JSON.parse(session);
        if (userData && userData.role === 'vendeur') {
          setVendor(userData);
        }
      } catch (e) {
        console.error("Erreur lecture session", e);
      }
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_session');
    window.location.href = '/login';
  };

  // Moteur de recherche et filtrage combiné
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.categorie.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'Tous' || product.statut === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f4f6f9]">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#0066c0] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-gray-500 font-medium">Initialisation du système d'administration...</p>
        </div>
      </div>
    );
  }

  const isStandard = vendor.code_plan === 'standard';

  return (
    <div className="min-h-screen bg-[#f4f6f9] flex font-sans text-[#2c3e50]">
      
      {/* ================= NAVIGATION LATÉRALE PRO ================= */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between hidden md:flex shrink-0 shadow-sm">
        <div>
          {/* Logo Zone */}
          <div className="h-16 px-6 border-b border-gray-100 flex items-center gap-2 bg-[#1e293b]">
            <div className="w-7 h-7 bg-[#38bdf8] rounded-lg flex items-center justify-center text-white font-black text-sm">G</div>
            <span className="text-base font-bold text-white tracking-wide">Asset Admin</span>
            <span className="text-[10px] bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded ml-auto font-mono">v2.1</span>
          </div>

          {/* User Profile Summary */}
          <div className="p-4 mx-4 my-4 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Structure</span>
            <span className="text-sm font-bold text-gray-800 block truncate">{vendor.nom}</span>
            <span className="text-[11px] text-gray-500 block font-mono mt-0.5">Role: Vendeur (M1_CSI)</span>
          </div>

          {/* Nav Links */}
          <nav className="px-3 space-y-1">
            <button 
              onClick={() => setActiveTab('vue-ensemble')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'vue-ensemble' ? 'bg-[#ebf5ff] text-[#0066c0]' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <LayoutDashboard size={18} /> Vue globale
            </button>
            <button 
              onClick={() => setActiveTab('produits')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'produits' ? 'bg-[#ebf5ff] text-[#0066c0]' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Package size={18} /> Gestion Inventaire
            </button>
            <button 
              onClick={() => setActiveTab('campagnes')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'campagnes' ? 'bg-[#ebf5ff] text-[#0066c0]' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Tag size={18} /> Campagnes de pub
            </button>
          </nav>
        </div>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-gray-100">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors">
            <LogOut size={18} /> Déconnexion système
          </button>
        </div>
      </aside>

      {/* ================= ZONE DE CONTENU PRINCIPAL ================= */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 font-mono">SYS /</span>
            <h1 className="text-sm font-bold uppercase tracking-wider text-gray-700">
              {activeTab === 'vue-ensemble' ? 'Dashboard Global' : 'Gestionnaire fiches articles'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-gray-100 px-3 py-1.5 rounded-md border font-mono text-gray-600 font-bold">UID: {vendor.id_user}</span>
            <div className="w-8 h-8 rounded-full bg-[#0066c0] text-white flex items-center justify-center font-bold text-xs uppercase">{vendor.nom[0]}</div>
          </div>
        </header>

        {/* Conteneur fluide */}
        <div className="p-8 max-w-7xl mx-auto space-y-6">

          {/* Alerte standard */}
          {isStandard && activeTab === 'vue-ensemble' && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-center gap-3 shadow-sm">
              <Info size={16} className="text-amber-600 shrink-0"/>
              <div><span className="font-bold">Avis de facturation :</span> Le forfait standard applique un prélèvement unitaire de <span className="font-bold">0.50 $</span> par produit vérifié et validé en ligne.</div>
            </div>
          )}

          {/* ================= ONGLET : VUE ENSEMBLE (MÉTRIQUES STYLISÉES) ================= */}
          {activeTab === 'vue-ensemble' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* KPIs supérieurs blancs de ta maquette */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Volume total stock</div>
                  <div className="text-2xl font-bold mt-1 text-gray-800">44 Unités</div>
                  <div className="text-[11px] text-green-600 font-semibold flex items-center gap-1 mt-2">▲ +12% <span className="text-gray-400 font-normal">vs mois dernier</span></div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Flux financier estimé</div>
                  <div className="text-2xl font-bold mt-1 text-gray-800">4 180,00 $</div>
                  <div className="text-[11px] text-gray-400 font-normal flex items-center gap-1 mt-2">Évaluation brute du catalogue</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Campagnes actives</div>
                  <div className="text-2xl font-bold mt-1 text-gray-800">2 Programmées</div>
                  <div className="text-[11px] text-cyan-600 font-semibold flex items-center gap-1 mt-2">● En ligne <span className="text-gray-400 font-normal">sur Goobol</span></div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Disponibilité</div>
                  <div className="text-2xl font-bold mt-1 text-gray-800">92 %</div>
                  <div className="text-[11px] text-amber-600 font-semibold flex items-center gap-1 mt-2">■ 1 Référence <span className="text-gray-400 font-normal">épuisée</span></div>
                </div>
              </div>

              {/* Grille de Blocs Métiers Bleus/Sombres style Grid Dashboard */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-[#1e293b] text-white p-5 rounded-xl shadow-sm border border-slate-700 flex flex-col justify-between h-36">
                  <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-wider text-slate-400">Électronique</span><Layers size={16} className="text-slate-400"/></div>
                  <div><div className="text-3xl font-bold tracking-tight">04</div><div className="text-[11px] text-slate-400 mt-1">Générateurs & Onduleurs configurés</div></div>
                </div>
                <div className="bg-[#1e293b] text-white p-5 rounded-xl shadow-sm border border-slate-700 flex flex-col justify-between h-36">
                  <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-wider text-slate-400">Informatique</span><BarChart3 size={16} className="text-slate-400"/></div>
                  <div><div className="text-3xl font-bold tracking-tight">12</div><div className="text-[11px] text-slate-400 mt-1">Unités centrales et serveurs répertoriés</div></div>
                </div>
                <div className="bg-[#2563eb] text-white p-5 rounded-xl shadow-sm border border-blue-500 flex flex-col justify-between h-36">
                  <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-wider text-blue-200">Total catalogue</span><ShoppingBag size={16} className="text-blue-200"/></div>
                  <div><div className="text-3xl font-bold tracking-tight">04</div><div className="text-[11px] text-blue-200 mt-1">Fiches matérielles actives au marché</div></div>
                </div>
              </div>

              {/* Raccourci vers la table */}
              <div className="bg-white border rounded-xl p-6 shadow-sm flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-gray-800">Prêt pour un inventaire de fiches ?</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Accédez aux modules de modification, d'impression de fiches et de gestion des stocks.</p>
                </div>
                <button onClick={() => setActiveTab('produits')} className="bg-[#0066c0] hover:bg-[#005299] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors">Ouvrir l'inventaire</button>
              </div>
            </div>
          )}

          {/* ================= ONGLET : GESTION INVENTAIRE (MÉCANIQUE DE RECHERCHE) ================= */}
          {activeTab === 'produits' && (
            <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-200">
              
              {/* BARRE DE RECHERCHE AVANCÉE & FILTRES */}
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
                
                {/* Bloc Input recherche */}
                <div className="relative w-full md:w-96">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Rechercher par ID, nom, catégorie..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-xs focus:bg-white focus:border-[#0066c0] focus:ring-1 focus:ring-[#0066c0] outline-none transition-all"
                  />
                </div>

                {/* Sélecteurs de filtre */}
                <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                  <div className="flex bg-gray-100 p-0.5 rounded-lg border text-[11px] font-bold">
                    <button onClick={() => setFilterStatus('Tous')} className={`px-3 py-1 rounded-md transition-all ${filterStatus === 'Tous' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>Tous</button>
                    <button onClick={() => setFilterStatus('Actif')} className={`px-3 py-1 rounded-md transition-all ${filterStatus === 'Actif' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>Actifs</button>
                    <button onClick={() => setFilterStatus('En Rupture')} className={`px-3 py-1 rounded-md transition-all ${filterStatus === 'En Rupture' ? 'bg-white text-rose-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>Ruptures</button>
                  </div>

                  <button className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm">
                    <PlusCircle size={14}/> Nouvel Article
                  </button>
                </div>

              </div>

              {/* LISTE DES COMPOSANTS SOUS FORME DE CARTES D'INVENTAIRE TECHNIQUE */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <div key={p.id} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:border-[#0066c0] transition-all flex flex-col justify-between overflow-hidden">
                      
                      {/* En-tête de carte */}
                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-bold">{p.id}</span>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                            p.statut === 'Actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            ● {p.statut}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-sm text-gray-800 line-clamp-1">{p.nom}</h4>
                          <div className="flex items-center gap-1 text-[11px] text-gray-400 font-medium mt-1">
                            <span>{p.categorie}</span>
                          </div>
                        </div>

                        {/* Informations techniques complémentaires */}
                        <div className="pt-2 text-[11px] space-y-1 text-gray-500 border-t border-gray-50 font-medium">
                          <div className="flex justify-between"><span>Prix de vente unitaire :</span><span className="font-bold text-gray-700">{p.prix},00 $</span></div>
                          <div className="flex justify-between"><span>Unités en stock :</span><span className="font-bold text-gray-700">{p.stock}</span></div>
                          <div className="flex justify-between"><span>Garantie usine jusqu'au :</span><span className="font-mono text-gray-600">{p.garantie}</span></div>
                        </div>

                        {/* Barcodes simulés de ta maquette */}
                        <div className="pt-2 flex items-center justify-between opacity-40">
                          <QrCode size={24} className="text-gray-700"/>
                          <div className="h-4 w-24 bg-repeat-x" style={{ backgroundImage: "linear-gradient(to right, #000 2px, transparent 2px, transparent 4px, #000 4px, #000 5px, transparent 5px)" }}></div>
                        </div>
                      </div>

                      {/* Barre d'actions basse */}
                      <div className="bg-gray-50 border-t border-gray-100 px-4 py-2 flex items-center justify-between">
                        <button className="text-gray-500 hover:text-[#0066c0] text-[11px] font-bold flex items-center gap-1 px-2 py-1 rounded hover:bg-white transition-all"><Eye size={12}/> Détails</button>
                        <button className="text-gray-500 hover:text-amber-600 text-[11px] font-bold flex items-center gap-1 px-2 py-1 rounded hover:bg-white transition-all"><Edit3 size={12}/> Éditer</button>
                        <button className="text-gray-500 hover:text-rose-600 text-[11px] font-bold flex items-center gap-1 px-2 py-1 rounded hover:bg-white transition-all"><Trash2 size={12}/> Retirer</button>
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="col-span-full bg-white border border-dashed rounded-xl p-12 text-center text-xs text-gray-400 font-medium">
                    Aucun matériel ou article ne correspond à votre recherche actuelle ("{searchTerm}").
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ================= ONGLET : PUBLICITÉS ================= */}
          {activeTab === 'campagnes' && (
            <div className="bg-white border rounded-xl p-8 text-center text-xs text-gray-400 font-medium shadow-sm">
              Module publicitaire unifié. Utilisez cet onglet pour lier vos fiches d'inventaire aux bandeaux d'affichage Goobol.
            </div>
          )}

        </div>
      </main>
    </div>
  );
}




























































// import React, { useEffect, useState } from 'react';
// import { 
//   LayoutDashboard, Package, Tag, MessageSquare, 
//   LogOut, TrendingUp, DollarSign, ShoppingBag, 
//   PlusCircle, Info, Search, Eye, Edit3, Trash2, 
//   Layers, QrCode, BarChart3, X, Save
// } from 'lucide-react';

// export default function DashboardVendeur() {
//   const [vendor, setVendor] = useState({ nom: "Ma Boutique", code_plan: "standard", id_user: 0 });
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState('produits'); // Mis sur produits par défaut pour tester vite
  
//   // États de recherche et filtre
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterStatus, setFilterStatus] = useState('Tous');

//   // État de la liste des produits
//   const [products, setProducts] = useState([
//     { id: "PRD-001", nom: "Générateur de Secours 5KVA", categorie: "Électronique", stock: 4, prix: 1200, statut: "Actif", garantie: "2027-03-01" },
//     { id: "PRD-002", nom: "Ordinateur de Bureau Pro i7", categorie: "Informatique", stock: 12, prix: 750, statut: "Actif", garantie: "2028-09-01" },
//     { id: "PRD-003", nom: "Réfrigérateur Industriel", categorie: "Électroménager", stock: 0, prix: 1600, statut: "En Rupture", garantie: "2026-07-15" }
//   ]);

//   // ================= ÉTATS POUR LA MODALE (FORMULAIRE) =================
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [modalMode, setModalMode] = useState('add'); // 'add' ou 'edit'
//   const [formData, setFormData] = useState({
//     id: '', nom: '', categorie: '', stock: 0, prix: 0, statut: 'Actif', garantie: ''
//   });

//   useEffect(() => {
//     const session = localStorage.getItem('user_session');
//     if (session) {
//       try {
//         const userData = JSON.parse(session);
//         if (userData && userData.role === 'vendeur') setVendor(userData);
//       } catch (e) { console.error("Erreur session", e); }
//     }
//     setLoading(false);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('user_session');
//     window.location.href = '/login';
//   };

//   // ================= FONCTIONS D'ACTION CRUD =================

//   // 1. SUPPRIMER
//   const handleDelete = (id) => {
//     if (window.confirm(`Êtes-vous sûr de vouloir retirer le produit ${id} de votre catalogue ?`)) {
//       setProducts(products.filter(product => product.id !== id));
//     }
//   };

//   // 2. OUVRIR MODALE POUR AJOUTER
//   const openAddModal = () => {
//     setModalMode('add');
//     setFormData({ id: '', nom: '', categorie: 'Électronique', stock: 1, prix: 0, statut: 'Actif', garantie: '' });
//     setIsModalOpen(true);
//   };

//   // 3. OUVRIR MODALE POUR MODIFIER
//   const openEditModal = (product) => {
//     setModalMode('edit');
//     setFormData(product);
//     setIsModalOpen(true);
//   };

//   // 4. SOUMETTRE LE FORMULAIRE (AJOUT OU MODIFICATION)
//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (modalMode === 'add') {
//       // Création d'un ID fictif unique (Ex: PRD-847)
//       const newId = `PRD-${Math.floor(100 + Math.random() * 900)}`;
      
//       // Auto-bascule du statut si stock à zéro
//       const statutFinal = parseInt(formData.stock) === 0 ? "En Rupture" : formData.statut;
      
//       setProducts([{ ...formData, id: newId, statut: statutFinal }, ...products]);
//     } 
//     else {
//       // Modification
//       setProducts(products.map(p => {
//         if (p.id === formData.id) {
//           const statutFinal = parseInt(formData.stock) === 0 ? "En Rupture" : formData.statut;
//           return { ...formData, statut: statutFinal };
//         }
//         return p;
//       }));
//     }
//     setIsModalOpen(false); // Ferme la modale
//   };

//   // Gestion des changements dans le formulaire
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };


//   // ================= FILTRAGE =================
//   const filteredProducts = products.filter(product => {
//     const matchesSearch = product.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           product.id.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = filterStatus === 'Tous' || product.statut === filterStatus;
//     return matchesSearch && matchesFilter;
//   });

//   if (loading) return <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center">Chargement...</div>;

//   return (
//     <div className="min-h-screen bg-[#f4f6f9] flex font-sans text-[#2c3e50]">
      
//       {/* ================= BARRE LATÉRALE ================= */}
//       <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between hidden md:flex shrink-0 shadow-sm">
//         <div>
//           <div className="h-16 px-6 flex items-center gap-2 bg-[#1e293b]">
//             <div className="w-7 h-7 bg-[#38bdf8] rounded-lg flex items-center justify-center text-white font-black text-sm">G</div>
//             <span className="text-base font-bold text-white">Asset Admin</span>
//           </div>
//           <div className="p-4 mx-4 my-4 bg-gray-50 rounded-xl border border-gray-100">
//             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Structure</span>
//             <span className="text-sm font-bold text-gray-800 block truncate">{vendor.nom}</span>
//           </div>
//           <nav className="px-3 space-y-1">
//             <button onClick={() => setActiveTab('vue-ensemble')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'vue-ensemble' ? 'bg-[#ebf5ff] text-[#0066c0]' : 'text-gray-600 hover:bg-gray-50'}`}><LayoutDashboard size={18} /> Vue globale</button>
//             <button onClick={() => setActiveTab('produits')} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'produits' ? 'bg-[#ebf5ff] text-[#0066c0]' : 'text-gray-600 hover:bg-gray-50'}`}><Package size={18} /> Gestion Inventaire</button>
//           </nav>
//         </div>
//         <div className="p-4 border-t border-gray-100">
//           <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50"><LogOut size={18} /> Déconnexion</button>
//         </div>
//       </aside>

//       {/* ================= CONTENU PRINCIPAL ================= */}
//       <main className="flex-1 overflow-y-auto relative">
//         <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm">
//           <h1 className="text-sm font-bold uppercase tracking-wider text-gray-700">Gestionnaire fiches articles</h1>
//           <span className="text-xs bg-gray-100 px-3 py-1 rounded border font-mono text-gray-600 font-bold">UID: {vendor.id_user}</span>
//         </header>

//         <div className="p-8 max-w-7xl mx-auto space-y-6">
//           {/* ... (Garde la vue-ensemble de mon message précédent si tu le souhaites) ... */}

//           {activeTab === 'produits' && (
//             <div className="space-y-4 animate-in slide-in-from-bottom-2 duration-200">
              
//               {/* BARRE D'ACTIONS */}
//               <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-3 justify-between items-center">
//                 <div className="relative w-full md:w-96">
//                   <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                   <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Rechercher par ID ou nom..." className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-xs focus:ring-1 focus:ring-[#0066c0] outline-none" />
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <div className="flex bg-gray-100 p-0.5 rounded-lg border text-[11px] font-bold">
//                     <button onClick={() => setFilterStatus('Tous')} className={`px-3 py-1 rounded-md ${filterStatus === 'Tous' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}>Tous</button>
//                     <button onClick={() => setFilterStatus('Actif')} className={`px-3 py-1 rounded-md ${filterStatus === 'Actif' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500'}`}>Actifs</button>
//                   </div>
//                   {/* BOUTON AJOUTER */}
//                   <button onClick={openAddModal} className="bg-[#0066c0] hover:bg-[#005299] text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors">
//                     <PlusCircle size={14}/> Nouvel Article
//                   </button>
//                 </div>
//               </div>

//               {/* GRILLE DES PRODUITS */}
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {filteredProducts.map((p) => (
//                   <div key={p.id} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:border-[#0066c0] transition-all flex flex-col justify-between overflow-hidden">
//                     <div className="p-5 space-y-3">
//                       <div className="flex items-center justify-between">
//                         <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-bold">{p.id}</span>
//                         <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${p.statut === 'Actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
//                           ● {p.statut}
//                         </span>
//                       </div>
//                       <div>
//                         <h4 className="font-bold text-sm text-gray-800 line-clamp-1">{p.nom}</h4>
//                         <div className="text-[11px] text-gray-400 font-medium mt-1">{p.categorie}</div>
//                       </div>
//                       <div className="pt-2 text-[11px] space-y-1 text-gray-500 border-t border-gray-50 font-medium">
//                         <div className="flex justify-between"><span>Prix de vente :</span><span className="font-bold text-gray-700">{p.prix} $</span></div>
//                         <div className="flex justify-between"><span>Stock disponible :</span><span className={`font-bold ${p.stock === 0 ? 'text-red-500' : 'text-gray-700'}`}>{p.stock}</span></div>
//                       </div>
//                     </div>
//                     {/* BOUTONS D'ACTION PAR CARTE */}
//                     <div className="bg-gray-50 border-t border-gray-100 px-4 py-2 flex items-center justify-between">
//                       <button onClick={() => openEditModal(p)} className="text-gray-500 hover:text-amber-600 text-[11px] font-bold flex items-center gap-1 px-2 py-1 rounded hover:bg-white transition-all"><Edit3 size={12}/> Éditer</button>
//                       <button onClick={() => handleDelete(p.id)} className="text-gray-500 hover:text-rose-600 text-[11px] font-bold flex items-center gap-1 px-2 py-1 rounded hover:bg-white transition-all"><Trash2 size={12}/> Retirer</button>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//             </div>
//           )}
//         </div>

//         {/* ================= MODALE (POP-UP) AJOUT / MODIFICATION ================= */}
//         {isModalOpen && (
//           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//             <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
              
//               <div className="bg-[#1e293b] p-4 flex items-center justify-between">
//                 <h3 className="text-white font-bold text-sm">
//                   {modalMode === 'add' ? 'Ajouter une nouvelle référence' : `Modifier la fiche ${formData.id}`}
//                 </h3>
//                 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white"><X size={18}/></button>
//               </div>

//               <form onSubmit={handleSubmit} className="p-6 space-y-4">
                
//                 <div>
//                   <label className="block text-xs font-bold text-gray-700 mb-1">Nom du produit *</label>
//                   <input required type="text" name="nom" value={formData.nom} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#0066c0] outline-none" placeholder="Ex: Ordinateur portable HP"/>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-bold text-gray-700 mb-1">Catégorie</label>
//                     <select name="categorie" value={formData.categorie} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#0066c0] outline-none bg-white">
//                       <option value="Électronique">Électronique</option>
//                       <option value="Informatique">Informatique</option>
//                       <option value="Électroménager">Électroménager</option>
//                       <option value="Vêtements">Vêtements</option>
//                     </select>
//                   </div>
//                   <div>
//                     <label className="block text-xs font-bold text-gray-700 mb-1">Statut d'affichage</label>
//                     <select name="statut" value={formData.statut} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#0066c0] outline-none bg-white">
//                       <option value="Actif">Actif</option>
//                       <option value="En Rupture">En Rupture (Masqué)</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-bold text-gray-700 mb-1">Prix ($)</label>
//                     <input required type="number" min="0" step="0.01" name="prix" value={formData.prix} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#0066c0] outline-none"/>
//                   </div>
//                   <div>
//                     <label className="block text-xs font-bold text-gray-700 mb-1">Stock</label>
//                     <input required type="number" min="0" name="stock" value={formData.stock} onChange={handleInputChange} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-[#0066c0] outline-none"/>
//                   </div>
//                 </div>

//                 <div className="pt-4 flex justify-end gap-3 border-t mt-6">
//                   <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-100 rounded-lg">Annuler</button>
//                   <button type="submit" className="px-4 py-2 text-sm font-bold text-white bg-[#0066c0] hover:bg-[#005299] rounded-lg flex items-center gap-2">
//                     <Save size={16}/> {modalMode === 'add' ? 'Créer la fiche' : 'Enregistrer'}
//                   </button>
//                 </div>

//               </form>
//             </div>
//           </div>
//         )}

//       </main>
//     </div>
//   );
// }