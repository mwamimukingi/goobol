import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, User, MapPin, CreditCard, Settings, ChevronRight, 
  Clock, Truck, CheckCircle2, AlertTriangle, LogOut, ShieldCheck,
  Star, Send, ShieldAlert, ArrowLeft, RefreshCw, Save
} from 'lucide-react';
import { apiFetch } from '../utils/api';

// =========================================================================
// SOUS-COMPOSANT INTERACTIF : GESTION DE RECEPTION, QUALITE & LITIGES (AcheteurActions)
// =========================================================================
function AcheteurActions({ orderId, onBack, currentUser, themeColor = 'orange', onRefresh }) {
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [orderDetail, setOrderDetail] = useState(null);
  const [actionTab, setActionTab] = useState('confirm'); // 'confirm' ou 'dispute'
  
  // Évaluation
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  // Litige
  const [disputeReason, setDisputeReason] = useState("");
  const [disputeCategory, setDisputeCategory] = useState("non_conforme");
  const [submitting, setSubmitting] = useState(false);

  const API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/acheteur_action_api.php';

  useEffect(() => {
    fetchOrderDetail();
  }, [orderId]);

  const fetchOrderDetail = async () => {
    setLoading(true);
    try {
      const data = await apiFetch(`${API_URL}?action=get_order_status&order_id=${orderId}`);
      if (data.success) {
        setOrderDetail(data.order);
      } else {
        loadFallbackOrder();
      }
    } catch (err) {
      console.error("Échec du chargement du détail commande :", err.message);
      setErrorMsg("Impossible de charger les détails. Mode démonstration actif.");
      loadFallbackOrder();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackOrder = () => {
    setOrderDetail({
      id_commande: orderId,
      code_commande: orderId,
      montant_total: 1380.00,
      statut_logistique: "En transit vers Goma",
      date_commande: "16 Mai 2026",
      adresse_livraison: "Avenue de la Paix, N° 14, Quartier Les Volcans, Goma",
      boutique_id: 1,
      vendeur_nom: "Altech Énergie Sarl",
      produit_nom: "Générateur de Secours 5KVA - Diesel Silencieux",
      id_produit: 101,
      deja_evalue: false,
      deja_litige: false
    });
  };

  const handleConfirmReceipt = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    const payload = {
      order_id: orderId,
      id_client: currentUser.id,
      note: rating,
      commentaire: comment,
      id_produit: orderDetail.id_produit,
      boutique_id: orderDetail.boutique_id
    };

    try {
      const data = await apiFetch(`${API_URL}?action=confirm_and_rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (data.success) {
        setSuccessMsg("Réception validée et fonds débloqués !");
        fetchOrderDetail();
        if (onRefresh) onRefresh();
      } else {
        setErrorMsg(data.message || "Échec de la confirmation.");
        simulateConfirmLocal();
      }
    } catch (err) {
      setErrorMsg(`Erreur réseau : ${err.message}`);
      simulateConfirmLocal();
    } finally {
      setSubmitting(false);
    }
  };

  const simulateConfirmLocal = () => {
    setOrderDetail(prev => ({ ...prev, statut_logistique: "Mis à disposition", deja_evalue: true }));
    setSuccessMsg("Réception confirmée localement (Mode Démo).");
    if (onRefresh) onRefresh();
  };

  const handleDeclareDispute = async (e) => {
    e.preventDefault();
    if (!disputeReason.trim()) {
      setErrorMsg("Veuillez fournir une explication claire.");
      return;
    }
    setSubmitting(true);
    setErrorMsg("");

    const payload = {
      order_id: orderId,
      id_client: currentUser.id,
      boutique_id: orderDetail.boutique_id,
      produit_nom: orderDetail.produit_nom,
      montant: orderDetail.montant_total,
      raison: disputeReason,
      categorie: disputeCategory
    };

    try {
      const data = await apiFetch(`${API_URL}?action=declare_dispute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (data.success) {
        setSuccessMsg("Litige ouvert. Les fonds sous séquestre sont gelés.");
        fetchOrderDetail();
        if (onRefresh) onRefresh();
      } else {
        setErrorMsg(data.message || "Échec de l'ouverture du litige.");
        simulateDisputeLocal();
      }
    } catch (err) {
      setErrorMsg(`Erreur réseau : ${err.message}`);
      simulateDisputeLocal();
    } finally {
      setSubmitting(false);
    }
  };

  const simulateDisputeLocal = () => {
    setOrderDetail(prev => ({ ...prev, deja_litige: true }));
    setSuccessMsg("Litige ouvert localement (Fonds gelés pour l'arbitrage).");
    if (onRefresh) onRefresh();
  };

  if (loading) return <div className="text-center py-6 text-xs text-gray-500">Chargement des détails logistiques...</div>;

  return (
    <div className="bg-white rounded-2xl p-6 space-y-6 border border-gray-100 animate-in zoom-in-95 duration-200">
      {successMsg && (
        <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl text-xs font-bold flex items-center gap-2 border border-emerald-100">
          <CheckCircle2 size={16} className="text-emerald-600" /> {successMsg}
        </div>
      )}

      <div className="flex justify-between items-center border-b pb-4">
        <button onClick={onBack} className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1">
          <ArrowLeft size={14}/> Revenir à l'historique
        </button>
        <span className="text-[10px] font-mono font-black text-gray-400">Réf : {orderDetail.code_commande}</span>
      </div>

      <div className="bg-gray-50 p-4 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold text-gray-700">
        <div>
          <p className="text-gray-400 text-[10px] uppercase font-black">Produit acquis</p>
          <p className="text-gray-900 mt-1 font-bold">{orderDetail.produit_nom}</p>
          <p className="text-gray-400 text-[10px]">Vendeur : {orderDetail.vendeur_nom}</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] uppercase font-black">Fonds en Séquestre</p>
          <p className="text-gray-900 font-mono font-black mt-1">{orderDetail.montant_total},00 $</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] uppercase font-black">Statut acheminement</p>
          <p className="text-orange-600 font-bold mt-1 flex items-center gap-1"><Truck size={14}/> {orderDetail.statut_logistique}</p>
        </div>
      </div>

      {!orderDetail.deja_evalue && !orderDetail.deja_litige && (
        <div className="flex border-b text-xs font-bold uppercase tracking-wider">
          <button onClick={() => setActionTab('confirm')} className={`pb-3 px-4 border-b-2 ${actionTab === 'confirm' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-gray-400'}`}>✓ Confirmer Réception</button>
          <button onClick={() => setActionTab('dispute')} className={`pb-3 px-4 border-b-2 ${actionTab === 'dispute' ? 'border-rose-600 text-rose-800' : 'border-transparent text-gray-400'}`}>⚠ Déclarer un Litige</button>
        </div>
      )}

      {actionTab === 'confirm' && !orderDetail.deja_evalue && !orderDetail.deja_litige && (
        <form onSubmit={handleConfirmReceipt} className="space-y-4 text-xs font-medium text-gray-700">
          <div className="bg-emerald-50 p-3.5 rounded-xl text-emerald-900 leading-relaxed border border-emerald-100">
            <ShieldCheck size={16} className="text-emerald-600 inline mr-1 mb-0.5" />
            <strong>Règle d'arbitrage :</strong> En validant la réception, vous confirmez que le produit est conforme et de bonne qualité. Goobol reversera immédiatement les fonds au vendeur.
          </div>
          <div className="space-y-2">
            <label className="block font-bold">Évaluation de la qualité :</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button type="button" key={star} onClick={() => setRating(star)} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)}>
                  <Star size={20} className={star <= (hoverRating || rating) ? "text-orange-400" : "text-gray-200"} fill={star <= (hoverRating || rating) ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <label className="block font-bold">Votre commentaire :</label>
            <textarea required rows="3" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Partagez votre avis sur ce produit reçu à Goma..." className="w-full border rounded-xl p-3 outline-none focus:ring-1 focus:ring-orange-400 bg-gray-50"></textarea>
          </div>
          <button type="submit" disabled={submitting} className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2.5 rounded-xl transition-all">Valider la qualité & réception</button>
        </form>
      )}

      {actionTab === 'dispute' && !orderDetail.deja_evalue && !orderDetail.deja_litige && (
        <form onSubmit={handleDeclareDispute} className="space-y-4 text-xs font-medium text-gray-700">
          <div className="bg-rose-50 p-3.5 rounded-xl text-rose-950 leading-relaxed border border-rose-100">
            <ShieldAlert size={16} className="text-rose-600 inline mr-1 mb-0.5" />
            <strong>Séquestre bloqué :</strong> Déclarer un conflit gèle les fonds de la commande. Aucun versement ne sera fait au vendeur jusqu'à l'arbitrage de l'équipe Goobol.
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-bold">Motif du litige :</label>
            <select value={disputeCategory} onChange={(e) => setDisputeCategory(e.target.value)} className="border rounded-xl p-2 bg-white outline-none">
              <option value="non_conforme">Matériel non conforme à la description</option>
              <option value="defectueux">Matériel défectueux ou endommagé</option>
              <option value="non_recu">Non reçu à l'adresse de livraison</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="block font-bold">Expliquez précisément votre problème :</label>
            <textarea required rows="3" value={disputeReason} onChange={(e) => setDisputeReason(e.target.value)} placeholder="Précisez le dysfonctionnement..." className="w-full border rounded-xl p-3 outline-none focus:ring-1 focus:ring-rose-500 bg-gray-50"></textarea>
          </div>
          <button type="submit" disabled={submitting} className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-6 py-2.5 rounded-xl transition-all">Soumettre le dossier de litige</button>
        </form>
      )}

      {orderDetail.deja_evalue && (
        <div className="bg-emerald-50 text-emerald-800 p-6 rounded-2xl text-center space-y-2 border border-emerald-100">
          <CheckCircle2 size={32} className="text-emerald-600 mx-auto" />
          <h4 className="font-bold uppercase">Réception finalisée</h4>
          <p className="max-w-md mx-auto text-[11px] text-emerald-700">Vous avez confirmé la bonne réception et évaluer la qualité. Les fonds du séquestre de sécurité ont été débloqués pour le marchand.</p>
        </div>
      )}

      {orderDetail.deja_litige && (
        <div className="bg-amber-50 text-amber-800 p-6 rounded-2xl text-center space-y-2 border border-amber-100">
          <ShieldAlert size={32} className="text-amber-600 mx-auto" />
          <h4 className="font-bold uppercase">Litige en cours d'examen</h4>
          <p className="max-w-md mx-auto text-[11px] text-amber-700">Votre réclamation a été soumise au Tribunal de Commerce de Goobol. Les fonds restent gelés en séquestre d'arbitrage.</p>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// COMPOSANT PRINCIPAL : ESPACE CLIENT (MonCompte)
// =========================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('commandes');
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Session unifiée de l'acheteur
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    nom: "Mwami Mukingi Elisée",
    email: "elisee.mwami@goobol.com",
    telephone: "+243 971 234 567",
    adresseParDefaut: "N° 14, Avenue de la Paix, Quartier Les Volcans, Goma"
  });

  const [orders, setOrders] = useState([]);

  const API_URL = 'http://localhost/goobol_api/mon_compte_api.php';

  useEffect(() => {
    fetchClientData();
  }, [currentUser.id]);

  const fetchClientData = async () => {
    setLoading(true);
    try {
      // Récupérer le profil et l'historique d'achat connecté à MySQL
      const dataProfile = await apiFetch(`${API_URL}?action=get_profile&client_id=${currentUser.id}`);
      if (dataProfile.success) {
        setCurrentUser({
          id: dataProfile.profile.id_user,
          nom: dataProfile.profile.nom,
          email: dataProfile.profile.email,
          telephone: dataProfile.profile.telephone || "+243 971 234 567",
          adresseParDefaut: dataProfile.profile.adresse_defaut || "N° 14, Avenue de la Paix, Quartier Les Volcans, Goma"
        });
      }

      const dataOrders = await apiFetch(`${API_URL}?action=get_client_orders&client_id=${currentUser.id}`);
      if (Array.isArray(dataOrders)) {
        setOrders(dataOrders);
      } else {
        loadFallbackOrders();
      }
    } catch (err) {
      console.error("Échec du chargement des données client :", err.message);
      loadFallbackOrders();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackOrders = () => {
    setOrders([
      {
        id: "GB-2026-10024",
        date: "15 Mai 2026",
        total: 2700,
        statut: "en-cours",
        etapeLogistique: 2,
        articles: [
          { nom: "Générateur de Secours 5KVA - Diesel Silencieux", qte: 1, prix: 1200 },
          { nom: "Ordinateur de Bureau Pro i7 - 16GB RAM", qte: 2, prix: 750 }
        ]
      },
      {
        id: "GB-2026-10012",
        date: "28 Janvier 2026",
        total: 180,
        statut: "livre",
        etapeLogistique: 3,
        articles: [
          { nom: "Panneau Solaire 400W Monocristallin", qte: 1, prix: 180 }
        ]
      }
    ]);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch(`${API_URL}?action=update_profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: currentUser.id,
          telephone: currentUser.telephone,
          adresse: currentUser.adresseParDefaut
        })
      });
      if (data.success) {
        setSuccessMsg("Vos informations de sécurité Goobol ont été mises à jour !");
        setTimeout(() => setSuccessMsg(""), 4000);
      } else {
        setSuccessMsg("");
      }
    } catch (err) {
      console.error("Échec de la mise à jour du profil :", err.message);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-gray-500">Liaison à votre Espace Personnel...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111] antialiased">
      
      {/* HEADER SIMPLIFIÉ DE L'ESPACE CLIENT */}
      <header className="bg-[#131921] px-6 py-3 flex items-center justify-between text-white shadow-md">
        <Link to="/" className="flex items-baseline outline-none">
          <span className="text-2xl font-black text-white tracking-tighter">goobol</span>
          <span className="text-xs font-bold text-orange-400 ml-0.5">.com</span>
        </Link>
        <div className="flex items-center gap-4 text-xs font-medium">
          <span className="text-gray-300">Abonné : <span className="text-white font-bold">{currentUser.nom}</span></span>
          <Link to="/" className="bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded transition-colors font-bold">Boutique publique</Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        
        {/* TOAST DE SUCCÈS */}
        {successMsg && (
          <div className="bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 mb-6 animate-bounce">
            <CheckCircle2 size={16}/> {successMsg}
          </div>
        )}

        {/* EN-TÊTE DE BIENVENUE COMPACTE */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-xl font-black text-gray-900">Votre Espace Personnel</h1>
            <p className="text-xs text-gray-400 font-medium">Gérez vos acquisitions de matériels, configurez votre adresse et pilotez la conformité logistique.</p>
          </div>
          <button className="text-xs font-bold text-rose-600 hover:bg-rose-50 px-4 py-2 rounded-xl border border-rose-100 transition-colors flex items-center gap-1.5 outline-none">
            <LogOut size={14}/> Fermer la session
          </button>
        </div>

        {/* CONTENU PRINCIPAL : ARCHITECTURE À DEUX COLONNES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* MENU LATÉRAL DE NAVIGATION (3 COLONNES) */}
          <nav className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-1">
            <button 
              onClick={() => { setActiveTab('commandes'); setSelectedOrderId(null); }}
              className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeTab === 'commandes' ? 'bg-orange-50 text-orange-800' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Package size={16} /> Suivi d'acquisitions
            </button>
            <button 
              onClick={() => { setActiveTab('profil'); setSelectedOrderId(null); }}
              className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeTab === 'profil' ? 'bg-orange-50 text-orange-800' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <User size={16} /> Profil & Sécurité
            </button>
            <button 
              onClick={() => { setActiveTab('adresses'); setSelectedOrderId(null); }}
              className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeTab === 'adresses' ? 'bg-orange-50 text-orange-800' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <MapPin size={16} /> Carnet d'adresses
            </button>
          </nav>

          {/* ZONE D'AFFICHAGE DYNAMIQUE (9 COLONNES) */}
          <main className="lg:col-span-9">
            
            {/* SOUS-PANNEAU INTERACTIF D'ACTIONS VENDEUR/LITIGES */}
            {selectedOrderId ? (
              <AcheteurActions 
                orderId={selectedOrderId} 
                onBack={() => setSelectedOrderId(null)} 
                currentUser={currentUser}
                onRefresh={fetchClientData}
              />
            ) : (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm min-h-[400px]">
                
                {/* COMPOSANT ONGLET 1 : LES COMMANDES ET LE SUIVI LOGISTIQUE */}
                {activeTab === 'commandes' && (
                  <div className="space-y-6 animate-in fade-in duration-150">
                    <h2 className="text-sm font-black uppercase tracking-wide text-gray-800 border-b pb-3">Suivi de vos acquisitions à Goma</h2>
                    
                    {orders.length > 0 ? (
                      <div className="space-y-6">
                        {orders.map((order) => (
                          <div key={order.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white hover:border-gray-300 transition-all">
                            
                            {/* Barre supérieure d'infos de la commande */}
                            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-medium text-gray-500">
                              <div>
                                <span className="text-[10px] uppercase block tracking-wider text-gray-400">Date</span>
                                <span className="text-gray-800 font-bold">{order.date}</span>
                              </div>
                              <div>
                                <span className="text-[10px] uppercase block tracking-wider text-gray-400">Total payé</span>
                                <span className="text-gray-800 font-black font-mono">{order.total},00 $</span>
                              </div>
                              <div>
                                <span className="text-[10px] uppercase block tracking-wider text-gray-400">ID Référence</span>
                                <span className="text-gray-700 font-bold font-mono">{order.id}</span>
                              </div>
                              <div className="text-right self-center">
                                <button 
                                  onClick={() => setSelectedOrderId(order.id)}
                                  className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wide shadow-xs transition-colors"
                                >
                                  Gérer / Litige
                                </button>
                              </div>
                            </div>

                            {/* Contenu interne de la carte de commande */}
                            <div className="p-4 space-y-4">
                              <div className="divide-y divide-gray-100">
                                {order.articles.map((art, idx) => (
                                  <div key={idx} className="py-2 flex justify-between items-baseline text-xs font-semibold">
                                    <p className="text-gray-800 flex-1 truncate pr-4"><span className="text-orange-500 font-mono font-bold">x{art.qte}</span> {art.nom}</p>
                                    <span className="font-mono text-gray-900 font-bold">{art.prix * art.qte},00 $</span>
                                  </div>
                                ))}
                              </div>

                              {/* TRACKING GRAPH */}
                              <div className="pt-4 border-t border-gray-100 space-y-3">
                                <p className="text-[10px] font-black uppercase text-gray-400">Progression logistique réelle :</p>
                                
                                <div className="relative w-full flex justify-between items-center text-[10px] font-bold text-gray-400">
                                  <div className="absolute top-1.5 inset-x-0 h-1 bg-gray-100 -z-10 rounded-full"></div>
                                  <div className="absolute top-1.5 left-0 h-1 bg-orange-400 -z-10 rounded-full transition-all duration-500" style={{ width: order.etapeLogistique === 1 ? '0%' : order.etapeLogistique === 2 ? '50%' : '100%' }}></div>

                                  <div className="flex flex-col items-center gap-1 bg-white px-2">
                                    <Clock size={14} className={order.etapeLogistique >= 1 ? "text-orange-500" : "text-gray-300"} />
                                    <span className={order.etapeLogistique >= 1 ? "text-gray-900" : ""}>Validation SI</span>
                                  </div>

                                  <div className="flex flex-col items-center gap-1 bg-white px-2">
                                    <Truck size={14} className={order.etapeLogistique >= 2 ? "text-orange-500" : "text-gray-300"} />
                                    <span className={order.etapeLogistique >= 2 ? "text-gray-900" : ""}>En transit</span>
                                  </div>

                                  <div className="flex flex-col items-center gap-1 bg-white px-2">
                                    <CheckCircle2 size={14} className={order.etapeLogistique >= 3 ? "text-emerald-600" : "text-gray-300"} />
                                    <span className={order.etapeLogistique >= 3 ? "text-emerald-700 font-extrabold" : ""}>Dispo comptoir</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 text-center py-8">Aucune commande enregistrée à ce jour.</p>
                    )}
                  </div>
                )}

                {/* COMPOSANT ONGLET 2 : SECURITE ET COMPTE (CONNECTÉ) */}
                {activeTab === 'profil' && (
                  <form onSubmit={handleUpdateProfile} className="space-y-6 animate-in fade-in duration-150 text-xs font-semibold text-gray-700">
                    <h2 className="text-sm font-black uppercase tracking-wide text-gray-800 border-b pb-3">Informations de sécurité unifiées</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                      <div>
                        <label className="block text-gray-400 mb-1">Identité complète</label>
                        <input disabled type="text" value={currentUser.nom} className="w-full bg-gray-50 border rounded-lg px-3 py-2 font-bold text-gray-600 cursor-not-allowed"/>
                      </div>
                      <div>
                        <label className="block text-gray-400 mb-1">Adresse email</label>
                        <input disabled type="email" value={currentUser.email} className="w-full bg-gray-50 border rounded-lg px-3 py-2 font-mono text-gray-600 cursor-not-allowed"/>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-gray-500 mb-1">Numéro de téléphone joignable *</label>
                        <input type="tel" value={currentUser.telephone} onChange={(e) => setCurrentUser({...currentUser, telephone: e.target.value})} className="w-full border rounded-lg px-3 py-2 font-mono outline-none focus:ring-1 focus:ring-orange-500"/>
                      </div>
                    </div>

                    <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2 rounded-xl flex items-center gap-1.5">
                      <Save size={14}/> Enregistrer les paramètres
                    </button>
                  </form>
                )}

                {/* COMPOSANT ONGLET 3 : ADRESSES */}
                {activeTab === 'adresses' && (
                  <div className="space-y-6 animate-in fade-in duration-150 text-xs font-medium text-gray-700">
                    <h2 className="text-sm font-black uppercase tracking-wide text-gray-800 border-b pb-3">Votre carnet de livraison physique</h2>
                    
                    <div className="border border-orange-200 rounded-xl p-5 max-w-md bg-orange-50/10 space-y-2">
                      <span className="bg-orange-100 text-orange-800 font-black text-[9px] uppercase px-2 py-0.5 rounded tracking-wide">Adresse de transit Goobol Goma</span>
                      <p className="font-bold text-gray-900 text-sm">{currentUser.nom}</p>
                      <p className="text-gray-600 leading-relaxed font-semibold">{currentUser.adresseParDefaut}</p>
                      <p className="text-gray-400 font-mono text-[10px]">Goma, Nord-Kivu, RDC</p>
                    </div>
                  </div>
                )}

              </div>
            )}
          </main>

        </div>
      </div>
    </div>
  );
}