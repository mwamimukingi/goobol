import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, Package, Tag, MessageSquare, 
  Settings, LogOut, ShieldAlert, CheckCircle, 
  TrendingUp, DollarSign, ShoppingBag, PlusCircle, AlertTriangle 
} from 'lucide-react';

export default function DashboardVendeur() {
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('vue-ensemble');

  useEffect(() => {
    // 1. Sécurisation de la page : Vérification de la session locale
    const session = localStorage.getItem('user_session');
    if (!session) {
      window.location.href = '/login'; // Redirection si non connecté
      return;
    }

    const userData = JSON.parse(session);
    
    // On s'assure que seul un utilisateur ayant le rôle vendeur accède ici
    if (userData.role !== 'vendeur') {
      window.location.href = '/accueil'; 
      return;
    }

    setVendor(userData);
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_session');
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Chargement de votre espace Goobol Business...</p>
        </div>
      </div>
    );
  }

  // Définition des restrictions basées sur ton modèle d'affaires (Règles métiers)
  const isBasique = vendor.code_plan === 'basique';
  const isStandard = vendor.code_plan === 'standard';
  const isPro = vendor.code_plan === 'pro';

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex text-[#111]">
      
      {/* ================= BARRE LATÉRALE DE NAVIGATION ================= */}
      <aside className="w-64 bg-[#131921] text-white flex flex-col justify-between hidden md:flex shrink-0">
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-gray-800 flex items-baseline">
            <span className="text-2xl font-black tracking-tighter text-white">goobol</span>
            <span className="text-xs font-bold text-orange-400 ml-1">business</span>
          </div>

          {/* Profil Vendeur */}
          <div className="p-4 bg-[#1f2937] mx-3 my-4 rounded-lg border border-gray-700">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Entreprise</p>
            <p className="text-sm font-bold truncate text-orange-400">{vendor.nom}</p>
            <span className={`inline-block text-[10px] uppercase font-extrabold px-2 py-0.5 mt-2 rounded ${
              isPro ? 'bg-purple-600 text-white' : isStandard ? 'bg-blue-600 text-white' : 'bg-yellow-500 text-black'
            }`}>
              Forfait {vendor.code_plan}
            </span>
          </div>

          {/* Liens de navigation */}
          <nav className="px-3 space-y-1">
            <button 
              onClick={() => setActiveTab('vue-ensemble')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'vue-ensemble' ? 'bg-orange-500 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
            >
              <LayoutDashboard size={18} /> Vue d'ensemble
            </button>

            <button 
              onClick={() => setActiveTab('produits')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'produits' ? 'bg-orange-500 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
            >
              <Package size={18} /> Gestion Produits
            </button>

            {/* Onglet restreint ou adapté pour le plan Basique (Publicité uniquement) */}
            <button 
              onClick={() => setActiveTab('campagnes')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'campagnes' ? 'bg-orange-500 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
            >
              <Tag size={18} /> Campagnes Pubs {isBasique && <span className="ml-auto text-[10px] bg-green-600 px-1.5 py-0.5 rounded font-bold">Prioritaire</span>}
            </button>

            <button 
              onClick={() => setActiveTab('messages')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'messages' ? 'bg-orange-500 text-white' : 'hover:bg-gray-800 text-gray-300'}`}
            >
              <MessageSquare size={18} /> Messages Clients
            </button>
          </nav>
        </div>

        {/* Pied de la barre latérale */}
        <div className="p-4 border-t border-gray-800">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-400 hover:bg-gray-800 rounded-md transition-colors">
            <LogOut size={18} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* ================= CONTENU PRINCIPAL DE LA PAGE ================= */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        {/* Top Header Navbar */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 shadow-sm">
          <h1 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
            {activeTab === 'vue-ensemble' && "Tableau de Bord"}
            {activeTab === 'produits' && "Catalogue des Produits"}
            {activeTab === 'campagnes' && "Espace Publicitaire & Marketing"}
            {activeTab === 'messages' && "Messagerie instantanée"}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-gray-100 px-3 py-1.5 rounded-full border text-gray-600 font-medium">ID Vendeur : #{vendor.id_user}</span>
            <button onClick={handleLogout} className="md:hidden text-red-600 p-2"><LogOut size={20}/></button>
          </div>
        </header>

        {/* Contenu dynamique selon l'onglet actif */}
        <div className="p-8 max-w-6xl mx-auto">
          
          {/* AVIS METIER - ALERTE SPECIFIQUE SELON LE FORFAIT */}
          {isStandard && (
            <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded-r-lg text-sm text-blue-800 flex items-start gap-3">
              <Info size={18} className="mt-0.5 shrink-0"/>
              <div>
                <span className="font-bold">Mode Forfait Standard :</span> Conformément à nos conditions, la création de votre compte est soldée. Notez qu'une commission de <span className="font-bold">0.50 $</span> sera prélevée ou facturée à l'analyse de <b>chaque publication</b> de produit.
              </div>
            </div>
          )}

          {isBasique && (
            <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-600 rounded-r-lg text-sm text-yellow-800 flex items-start gap-3">
              <AlertTriangle size={18} className="mt-0.5 shrink-0"/>
              <div>
                <span className="font-bold">Mode Forfait Basique (Publicité) :</span> Votre abonnement mensuel de 15$ limite vos accès d'inventaire complet. Vous disposez d'un accès étendu pour propulser vos bannières publicitaires et vos ventes directes de premier niveau.
              </div>
            </div>
          )}

          {isPro && (
            <div className="mb-6 p-4 bg-purple-50 border-l-4 border-purple-600 rounded-r-lg text-sm text-purple-800 flex items-start gap-3">
              <CheckCircle size={18} className="mt-0.5 shrink-0 text-purple-600"/>
              <div>
                <span className="font-bold">Espace Professionnel Activé :</span> Vous gérez une infrastructure d'entreprise complète. Toutes les fonctionnalités avancées, outils de statistiques et modifications structurelles vous sont ouverts sans redevance par produit.
              </div>
            </div>
          )}

          {/* ================= ONGLET : VUE D'ENSEMBLE ================= */}
          {activeTab === 'vue-ensemble' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Cartes statistiques rapides */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 border rounded-xl shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Chiffre d'Affaires</p>
                    <h3 className="text-2xl font-black mt-1">{isBasique ? 'Restreint' : '0.00 $'}</h3>
                  </div>
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center"><DollarSign size={24}/></div>
                </div>

                <div className="bg-white p-6 border rounded-xl shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Articles en Ligne</p>
                    <h3 className="text-2xl font-black mt-1">0</h3>
                  </div>
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center"><ShoppingBag size={24}/></div>
                </div>

                <div className="bg-white p-6 border rounded-xl shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Performance Publicitaire</p>
                    <h3 className="text-2xl font-black mt-1">Stable</h3>
                  </div>
                  <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center"><TrendingUp size={24}/></div>
                </div>
              </div>

              {/* Box de gestion de l'activité centrale */}
              <div className="bg-white border rounded-xl p-8 shadow-sm text-center py-16">
                <Package className="mx-auto text-gray-300 mb-4" size={50} />
                <h3 className="text-lg font-bold mb-1">Bienvenue dans votre gestionnaire Goobol</h3>
                <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">Votre espace de commerce est opérationnel. Configurez vos fiches descriptives pour rendre vos produits disponibles auprès des acheteurs.</p>
                <button 
                  onClick={() => setActiveTab('produits')}
                  className="bg-[#131921] hover:bg-[#232f3e] text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-colors"
                >
                  Ajouter votre premier article
                </button>
              </div>
            </div>
          )}

          {/* ================= ONGLET : GESTION PRODUITS ================= */}
          {activeTab === 'produits' && (
            <div className="bg-white border rounded-xl p-6 shadow-sm animate-in slide-in-from-bottom-4 duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 mb-6">
                <div>
                  <h2 className="font-bold text-base">Vos publications d'articles</h2>
                  <p className="text-xs text-gray-500">Mettez à jour vos stocks, vos prix et vos images de vitrines.</p>
                </div>
                
                {/* Restriction fonctionnelle ou avertissement de facturation sur le bouton ajouter */}
                <button 
                  onClick={() => alert(isStandard ? "Note : La publication de ce produit ajoutera 0.50$ à vos frais de commission standard." : "Ouverture du formulaire de traitement du produit")}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm self-start"
                >
                  <PlusCircle size={16}/> Ajouter un nouveau produit
                </button>
              </div>

              {/* Table d'affichage vide par défaut (Prêt pour recevoir les appels API GET produits) */}
              <div className="text-center py-12 text-gray-400 text-sm">
                Aucun produit répertorié dans votre catalogue pour le moment.
              </div>
            </div>
          )}

          {/* ================= ONGLET : CAMPAGNES ================= */}
          {activeTab === 'campagnes' && (
            <div className="bg-white border rounded-xl p-6 shadow-sm animate-in fade-in duration-200">
              <h2 className="font-bold text-base mb-2">Campagnes de visibilité Goobol</h2>
              <p className="text-xs text-gray-500 mb-6">Boostez vos ventes en plaçant vos produits vedettes en tête de liste sur le marché local.</p>
              
              <div className="p-6 border border-dashed rounded-lg bg-gray-50 text-center text-sm text-gray-600">
                {isBasique 
                  ? "Votre forfait Basique vous donne une visibilité publicitaire native. Créez vos bannières prioritaires ici." 
                  : "Outil de gestion marketing disponible. Créez des bannières ciblées pour les acheteurs de la plateforme."
                }
                <div className="mt-4">
                  <button className="bg-orange-500 text-white font-bold px-4 py-2 rounded text-xs">Planifier une campagne</button>
                </div>
              </div>
            </div>
          )}

          {/* ================= ONGLET : MESSAGES ================= */}
          {activeTab === 'messages' && (
            <div className="bg-white border rounded-xl p-6 shadow-sm text-center py-12 text-gray-400 text-sm animate-in fade-in duration-200">
              <MessageSquare className="mx-auto text-gray-300 mb-3" size={32}/>
              Vos conversations avec les clients s'afficheront ici dès qu'un utilisateur vous contactera sur un article.
            </div>
          )}

        </div>
      </main>
    </div>
  );
}