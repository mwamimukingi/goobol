import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, AlertTriangle, Star, ShieldCheck, 
  Clock, Truck, ArrowLeft, Send, ShieldAlert, 
  MessageSquare, ThumbsUp, HelpCircle, RefreshCw
} from 'lucide-react';

export default function AcheteurActions({ orderId, onBack, currentUser, themeColor = 'blue' }) {
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  
  // États de l'interface
  const [orderDetail, setOrderDetail] = useState(null);
  const [actionTab, setActionTab] = useState('confirm'); // 'confirm' ou 'dispute'
  
  // États de l'évaluation (Avis)
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  // États du litige
  const [disputeReason, setDisputeReason] = useState("");
  const [disputeCategory, setDisputeCategory] = useState("non_conforme"); // non_conforme, non_recu, defectueux
  const [submitting, setSubmitting] = useState(false);

  const API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/acheteur_action_api.php';

  useEffect(() => {
    fetchOrderDetail();
  }, [orderId]);

  const fetchOrderDetail = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}?action=get_order_status&order_id=${orderId}`);
      const data = await res.json();
      if (data.success) {
        setOrderDetail(data.order);
      } else {
        loadFallbackOrder();
      }
    } catch (err) {
      console.warn("API de confirmation hors-ligne. Chargement du mode Démo.");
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

  // ================= ACTION 1 : CONFIRMER LA RÉCEPTION & QUALITÉ =================
  const handleConfirmReceipt = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    const payload = {
      order_id: orderId,
      id_client: currentUser.id,
      note: rating,
      commentaire: comment,
      id_produit: orderDetail.id_produit,
      boutique_id: orderDetail.boutique_id
    };

    try {
      const res = await fetch(`${API_URL}?action=confirm_and_rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showSuccessToast("Réception confirmée et évaluation enregistrée ! Fonds libérés pour le vendeur.");
        fetchOrderDetail();
      } else {
        simulateConfirmLocal();
      }
    } catch (err) {
      simulateConfirmLocal();
    } finally {
      setSubmitting(false);
    }
  };

  const simulateConfirmLocal = () => {
    setOrderDetail(prev => ({
      ...prev,
      statut_logistique: "Mis à disposition",
      deja_evalue: true
    }));
    showSuccessToast("Confirmé localement (Mode Démo : Séquestre débloqué)");
  };

  // ================= ACTION 2 : DÉCLARATION DE CONFLIT / LITIGE =================
  const handleDeclareDispute = async (e) => {
    e.preventDefault();
    if (!disputeReason.trim()) {
      setErrorMsg("Veuillez fournir une explication détaillée de votre réclamation.");
      return;
    }
    setSubmitting(true);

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
      const res = await fetch(`${API_URL}?action=declare_dispute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showSuccessToast("Votre litige a été ouvert. Les fonds sont gelés sous séquestre.");
        fetchOrderDetail();
      } else {
        simulateDisputeLocal();
      }
    } catch (err) {
      simulateDisputeLocal();
    } finally {
      setSubmitting(false);
    }
  };

  const simulateDisputeLocal = () => {
    setOrderDetail(prev => ({
      ...prev,
      deja_litige: true
    }));
    showSuccessToast("Litige ouvert localement (Mode Démo : Fonds bloqués en arbitrage)");
  };

  const showSuccessToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Styles de Thème dynamiques
  const getTheme = () => {
    switch (themeColor) {
      case 'orange': return { primary: 'bg-[#e47911]', text: 'text-[#e47911]', hover: 'hover:bg-[#e47911]/90', focusRing: 'focus:ring-[#e47911]', bgLight: 'bg-orange-50' };
      case 'emerald': return { primary: 'bg-[#057a55]', text: 'text-[#057a55]', hover: 'hover:bg-[#057a55]/90', focusRing: 'focus:ring-[#057a55]', bgLight: 'bg-emerald-50' };
      case 'purple': return { primary: 'bg-[#7e22ce]', text: 'text-[#7e22ce]', hover: 'hover:bg-[#7e22ce]/90', focusRing: 'focus:ring-[#7e22ce]', bgLight: 'bg-purple-50' };
      case 'slate': return { primary: 'bg-[#1e293b]', text: 'text-[#1e293b]', hover: 'hover:bg-[#1e293b]/90', focusRing: 'focus:ring-[#1e293b]', bgLight: 'bg-slate-100' };
      case 'blue': 
      default: return { primary: 'bg-[#1d4ed8]', text: 'text-[#1d4ed8]', hover: 'hover:bg-[#1d4ed8]/90', focusRing: 'focus:ring-[#1d4ed8]', bgLight: 'bg-blue-50' };
    }
  };
  const theme = getTheme();

  if (loading) return <div className="text-center py-12 text-xs font-bold text-slate-400">Analyse de la commande...</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white border rounded-2xl shadow-sm p-6 space-y-6 animate-in zoom-in-95 duration-200">
      
      {/* TOAST DE NOTIFICATION */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* HEADER ACTIONS ACHETEUR */}
      <div className="flex justify-between items-center border-b pb-4 shrink-0">
        <button onClick={onBack} className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1 outline-none">
          <ArrowLeft size={14}/> Retour à mes commandes
        </button>
        <span className="text-[10px] font-black uppercase text-slate-400 font-mono">Dossier : {orderDetail.code_commande}</span>
      </div>

      {/* RÉCAPITULATIF SYNTHÉTIQUE DE LA COMMANDE */}
      <div className="bg-slate-50 border p-4 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
        <div>
          <p className="text-gray-400 text-[10px] uppercase font-black">Matériel Commandé</p>
          <p className="text-gray-900 font-bold mt-1">{orderDetail.produit_nom}</p>
          <p className="text-slate-500 text-[10px] mt-0.5">Vendeur : {orderDetail.vendeur_nom}</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] uppercase font-black">Séquestre d'Achat</p>
          <p className="text-gray-900 font-black text-sm font-mono mt-1">{orderDetail.montant_total},00 $</p>
          <p className="text-slate-400 text-[9px] mt-0.5">Mobile Money Garanti</p>
        </div>
        <div>
          <p className="text-gray-400 text-[10px] uppercase font-black">Positionnement Logistique</p>
          <span className="inline-flex items-center gap-1 text-orange-600 font-bold mt-1">
            <Truck size={14}/> {orderDetail.statut_logistique}
          </span>
        </div>
      </div>

      {/* NAVIGATION INTERNE ACTIONS */}
      {!orderDetail.deja_evalue && !orderDetail.deja_litige && (
        <div className="flex border-b text-xs font-bold uppercase tracking-wider">
          <button 
            onClick={() => { setActionTab('confirm'); setErrorMsg(""); }}
            className={`pb-3 px-4 border-b-2 transition-all ${actionTab === 'confirm' ? 'border-emerald-600 text-emerald-800' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            ✓ Valider la Qualité & Réception
          </button>
          <button 
            onClick={() => { setActionTab('dispute'); setErrorMsg(""); }}
            className={`pb-3 px-4 border-b-2 transition-all ${actionTab === 'dispute' ? 'border-rose-600 text-rose-800' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            ⚠ Ouvrir un Litige / Conflit
          </button>
        </div>
      )}

      {/* ERREURS FORMULAIRE */}
      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
          <AlertTriangle size={14}/> {errorMsg}
        </div>
      )}

      {/* ================= BLOC ACTION A : CONFIRMATION & NOTATION ================= */}
      {actionTab === 'confirm' && !orderDetail.deja_evalue && !orderDetail.deja_litige && (
        <form onSubmit={handleConfirmReceipt} className="space-y-4 animate-in fade-in duration-200 text-xs font-semibold">
          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-start gap-2 text-emerald-900 leading-normal">
            <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>Règle de Séquestre de Goobol :</strong> En confirmant la bonne réception matérielle de votre commande, vous certifiez la qualité de l'équipement et autorisez la plateforme à transférer les {orderDetail.montant_total}$ séquestrés vers le compte du vendeur.</p>
          </div>

          {/* Notation par étoiles */}
          <div className="space-y-2">
            <label className="block text-gray-600 font-bold">Évaluation de la qualité du produit :</label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 outline-none transition-transform hover:scale-110"
                >
                  <Star 
                    size={24} 
                    className={star <= (hoverRating || rating) ? "text-orange-400" : "text-gray-200"}
                    fill={star <= (hoverRating || rating) ? "currentColor" : "none"}
                  />
                </button>
              ))}
              <span className="text-gray-400 font-bold ml-2 font-mono">({rating} / 5)</span>
            </div>
          </div>

          {/* Avis textuel */}
          <div className="space-y-1.5">
            <label className="block text-gray-600 font-bold">Laissez un avis sur l'expérience et le marchand :</label>
            <textarea 
              rows="3" 
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Décrivez en quelques mots la qualité du matériel reçu à Goma..."
              className={`w-full border rounded-xl p-3 text-xs outline-none focus:ring-1 focus:bg-white bg-slate-50 transition-all ${theme.focusRing}`}
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className={`text-white font-bold py-2.5 px-6 rounded-xl shadow-md transition-all flex items-center gap-1.5 ${theme.primary} ${theme.hover}`}
          >
            <Send size={14}/> {submitting ? "Validation..." : "Valider la réception & Évaluer"}
          </button>
        </form>
      )}

      {/* ================= BLOC ACTION B : DÉCLARATION DU LITIGE ================= */}
      {actionTab === 'dispute' && !orderDetail.deja_evalue && !orderDetail.deja_litige && (
        <form onSubmit={handleDeclareDispute} className="space-y-4 animate-in fade-in duration-200 text-xs font-semibold">
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-start gap-2 text-rose-900 leading-normal">
            <ShieldAlert size={18} className="text-rose-600 shrink-0 mt-0.5" />
            <p><strong>Gel de Séquestre Administratif :</strong> En ouvrant un litige, les fonds de votre commande ({orderDetail.montant_total}$) seront immédiatement gelés en séquestre d'arbitrage. Aucune somme ne sera transmise au vendeur avant l'arbitrage du tribunal Goobol.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 mb-1 font-bold">Catégorie du litige *</label>
              <select 
                value={disputeCategory} 
                onChange={(e) => setDisputeCategory(e.target.value)}
                className="w-full border rounded-xl px-3 py-2 bg-white outline-none font-bold"
              >
                <option value="non_conforme">Matériel non conforme à la fiche technique</option>
                <option value="non_recu">Matériel déclaré livré mais non reçu</option>
                <option value="defectueux">Matériel défectueux ou endommagé</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-gray-600 font-bold">Justifiez en détail votre réclamation *</label>
            <textarea 
              rows="4" 
              required
              value={disputeReason}
              onChange={(e) => setDisputeReason(e.target.value)}
              placeholder="Expliquez précisément le problème technique ou logistique rencontré à Goma pour l'audit..."
              className="w-full border rounded-xl p-3 text-xs outline-none focus:ring-1 focus:bg-white bg-slate-50 transition-all focus:ring-rose-500"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={submitting}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-md transition-all flex items-center gap-1.5"
          >
            <ShieldAlert size={14}/> {submitting ? "Enregistrement du litige..." : "Soumettre le Litige au Tribunal"}
          </button>
        </form>
      )}

      {/* ================= ÉCRANS D'ÉTATS DÉJÀ ENREGISTRÉS ================= */}
      {orderDetail.deja_evalue && (
        <div className="p-8 text-center space-y-3 bg-emerald-50 border border-emerald-100 rounded-2xl animate-in zoom-in-95">
          <CheckCircle2 size={36} className="text-emerald-600 mx-auto"/>
          <h3 className="font-black text-sm text-emerald-900 uppercase">Réception validée et finalisée !</h3>
          <p className="text-xs text-emerald-800 leading-normal max-w-sm mx-auto">Vous avez validé la qualité de ce produit. Le séquestre logistique a été débloqué avec succès pour le marchand partenaire.</p>
        </div>
      )}

      {orderDetail.deja_litige && (
        <div className="p-8 text-center space-y-3 bg-amber-50 border border-amber-100 rounded-2xl animate-in zoom-in-95">
          <ShieldAlert size={36} className="text-amber-600 mx-auto"/>
          <h3 className="font-black text-sm text-amber-900 uppercase">Arbitrage de litige en cours</h3>
          <p className="text-xs text-amber-800 leading-normal max-w-sm mx-auto">Un dossier de conflit a été ouvert pour cette commande. Les fonds ({orderDetail.montant_total}$) sont gelés sous séquestre d'arbitrage central jusqu'à l'examen des preuves.</p>
        </div>
      )}

    </div>
  );
}