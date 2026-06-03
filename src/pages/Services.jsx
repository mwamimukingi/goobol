import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Importation du hook de navigation de react-router-dom
import { 
  HelpCircle, Search, Package, ShieldCheck, RefreshCw, 
  User, MessageSquare, Send, ChevronDown, ChevronUp, 
  Phone, Mail, MapPin, CheckCircle2, AlertCircle, ArrowLeft, Menu
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function Services({ currentUser = { id: 1, nom: "Mwami Mukingi Elisée" } }) {
  const navigate = useNavigate(); // Déclaration de la fonction de navigation de react-router-dom

  // --- ÉTATS DE L'INTERFACE UTILISATEUR (UI) ---
  const [searchHelp, setSearchHelp] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // --- ÉTAT DU FORMULAIRE DE SUPPORT ---
  const [supportForm, setSupportForm] = useState({
    sujet: "logistique",
    message: ""
  });

  const API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/vendeur_pro_apii.php'; // Utilise l'API de support existante

  // --- COMPOSANT DE FAQ ---
  const faqData = [
    {
      id: 1,
      question: "Comment fonctionne la garantie de séquestre Goobol ?",
      reponse: "Lorsque vous payez par Mobile Money (M-Pesa, Airtel Money), vos fonds ne sont pas directement versés au vendeur. Ils restent bloqués en séquestre sécurisé chez Goobol. Une fois que vous récupérez le matériel au point de retrait à Goma ou qu'il est livré, vous confirmez la conformité sur votre espace personnel pour libérer les fonds."
    },
    {
      id: 2,
      question: "Quels sont les délais de livraison à Goma ?",
      reponse: "Pour tous les produits marqués 'Disponible dès demain', la livraison s'effectue sous 24 heures ouvrées directement à votre adresse physique (Himbi, Les Volcans, Kyeshero, etc.) ou en point de retrait agréé."
    },
    {
      id: 3,
      question: "Que faire en cas de matériel non conforme ou défectueux ?",
      reponse: "Si le matériel ne correspond pas à la fiche technique ou présente un défaut, n'approuvez pas la réception. Allez dans votre espace personnel, cliquez sur 'Gérer / Litige' sur la commande concernée, et cliquez sur 'Ouvrir un Litige'. Les fonds seront immédiatement gelés en arbitrage."
    },
    {
      id: 4,
      question: "Comment puis-je payer mes achats sur Goobol ?",
      reponse: "Nous prenons en charge les paiements sécurisés via Mobile Money : M-Pesa (Vodacom), Airtel Money et Orange Money. Les paiements par carte bancaire internationale sont également en cours de déploiement pour les importations directes."
    }
  ];

  // Filtrage dynamique de la FAQ par recherche
  const filteredFaq = faqData.filter(faq => 
    faq.question.toLowerCase().includes(searchHelp.toLowerCase()) ||
    faq.reponse.toLowerCase().includes(searchHelp.toLowerCase())
  );

  // --- SOUMISSION DU TICKET DE SUPPORT ---
  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    if (!supportForm.message.trim()) {
      setErrorMsg("Veuillez rédiger un message expliquant votre problème technique.");
      return;
    }
    setSubmitting(true);
    setErrorMsg("");

    const payload = {
      boutique_id: 1, // Associe par défaut au support général administrateur
      auteur: 'vendeur', // Rôle technique de message
      message: `[SUPPORT CLIENT - ${supportForm.sujet.toUpperCase()}] : ${supportForm.message}`
    };

    try {
      const data = await apiFetch(`${API_URL}?action=send_support_message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (data.success) {
        showSuccessToast("Votre demande d'assistance a bien été enregistrée. Un agent vous contactera.");
        setSupportForm({ sujet: "logistique", message: "" });
      } else {
        setErrorMsg(data.message || "Échec de l'envoi du ticket de support.");
        simulateSupportLocal();
      }
    } catch (err) {
      setErrorMsg(`Erreur réseau : ${err.message}`);
      simulateSupportLocal();
    } finally {
      setSubmitting(false);
    }
  };

  const simulateSupportLocal = () => {
    showSuccessToast("Demande transmise localement (Mode Démo de Soutenance).");
    setSupportForm({ sujet: "logistique", message: "" });
  };

  const showSuccessToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Liste des liens de sous-navigation d'en-tête Goobol
  const navItems = [
    { name: "Ventes Flash", path: "/" },
    { name: "Service Client", path: "/services" },
    { name: "Cartes cadeaux", path: "/services" },
    { name: "Vendre", path: "/dashboard" },
    { name: "Goobol Basics", path: "/produit" },
    { name: "Cuisine et Maison", path: "/" },
    { name: "Informatique", path: "/" }
  ];

  return (
    <div className="bg-[#eaeded] min-h-screen font-sans antialiased text-black">
      
      {/* BARRE DE SOUS-NAVIGATION IDENTIQUE À L'ACCUEIL */}
      <nav className="bg-[#232f3e] text-white text-xs flex items-center px-4 py-1.5 overflow-x-auto whitespace-nowrap shrink-0">
        <div 
          className="flex items-center gap-1 hover:border-white border border-transparent p-1 rounded cursor-pointer font-bold mr-2" 
          onClick={() => navigate('/')} // Retour à l'accueil
        >
          <Menu size={16} /> Toutes
        </div>
        {navItems.map((item, idx) => (
          <div 
            key={idx} 
            className="hover:border-white border border-transparent p-1 px-2 rounded cursor-pointer mx-1"
            onClick={() => navigate(item.path)} // Navigation dynamique vers les vraies routes de App.jsx !
          >
            {item.name}
          </div>
        ))}
      </nav>

      {/* CONTENU PRINCIPAL */}
      <div className="max-w-[1200px] mx-auto px-4 py-6 space-y-6">
        
        {/* BOUTON RETOUR SÉMANTIQUE */}
        <button 
          onClick={() => navigate('/')} 
          className="text-xs font-semibold text-[#007185] hover:text-[#c45500] hover:underline flex items-center gap-1 bg-white px-4 py-2 rounded-lg border shadow-xs transition-colors"
        >
          <ArrowLeft size={14} /> Revenir à l'accueil
        </button>
        
        {/* BANDEAU EN-TÊTE SERVICE CLIENTS */}
        <div className="bg-[#232f3e] text-white rounded-2xl p-8 relative overflow-hidden shadow-md">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
            <HelpCircle size={300} />
          </div>
          
          <div className="max-w-xl space-y-4 relative z-10">
            <span className="bg-orange-500 text-[#131921] text-[10px] font-black uppercase px-2.5 py-0.5 rounded shadow">
              Assistance Goobol Goma
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-none">
              Bonjour {currentUser ? currentUser.nom.split(' ')[0] : 'Cher Client'}. <br/>
              Comment pouvons-nous vous aider ?
            </h1>
            
            {/* Moteur de recherche d'aide */}
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                value={searchHelp}
                onChange={(e) => setSearchHelp(e.target.value)}
                placeholder="Décrivez votre problème ou posez une question (ex: séquestre, livraison)..." 
                className="w-full bg-white text-slate-800 text-xs pl-9 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-orange-400 transition-all shadow"
              />
            </div>
          </div>
        </div>

        {/* ACCÈS RAPIDE AUX ACTIONS SÉMANTIQUES (GRID 4 COLONNES) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 'orders', title: "Vos Commandes", desc: "Suivre vos colis, confirmer la réception ou déclarer un litige technique.", icon: <Package className="text-orange-500" size={24}/>, action: () => navigate('/cart') },
            { id: 'escrow', title: "Séquestre & Garantie", desc: "En savoir plus sur la protection de vos fonds Mobile Money.", icon: <ShieldCheck className="text-emerald-600" size={24}/>, action: () => setActiveFaq(1) },
            { id: 'profile', title: "Compte & Sécurité", desc: "Modifier votre adresse de livraison par défaut ou votre téléphone.", icon: <User className="text-blue-500" size={24}/>, action: () => navigate('/login') },
            { id: 'contact', title: "Nous Contacter", desc: "Échanger en direct avec notre support technique basé à Goma.", icon: <MessageSquare className="text-purple-500" size={24}/>, action: () => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' }) }
          ].map(card => (
            <div 
              key={card.id} 
              onClick={card.action}
              className="bg-white p-5 border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between group transform hover:-translate-y-0.5"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 group-hover:bg-orange-50 transition-colors">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 leading-tight group-hover:text-[#c45500]">{card.title}</h3>
                  <p className="text-[11px] text-gray-500 leading-normal font-semibold mt-1">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FOIRE AUX QUESTIONS & ACCORDÉON INTERACTIF */}
        <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-base font-black uppercase text-slate-800 border-b pb-3 flex items-center gap-1.5">
            <HelpCircle size={18} className="text-orange-500" /> Questions Fréquentes (FAQ)
          </h2>
          
          <div className="divide-y divide-gray-100">
            {filteredFaq.map((faq) => (
              <div key={faq.id} className="py-3.5 first:pt-0 last:pb-0">
                <button 
                  onClick={() => setActiveFaq(activeFaq === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between text-left text-xs font-bold text-gray-900 outline-none hover:text-[#c45500] transition-colors"
                >
                  <span>{faq.question}</span>
                  {activeFaq === faq.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                {activeFaq === faq.id && (
                  <p className="text-[11px] text-gray-500 font-semibold leading-relaxed mt-2.5 pl-2 border-l-2 border-l-orange-400 animate-in fade-in duration-200">
                    {faq.reponse}
                  </p>
                )}
              </div>
            ))}
            {filteredFaq.length === 0 && (
              <p className="text-xs text-gray-400 py-4 font-bold text-center">Aucune question d'aide ne correspond à votre recherche.</p>
            )}
          </div>
        </div>

        {/* FORMULAIRE DE CONTACT TECHNIQUE (DYNAMIQUE) */}
        <div id="contact-form" className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm space-y-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Infos de contact à gauche */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <h3 className="text-base font-black text-slate-900">Une question technique d'ingénierie ?</h3>
              <p className="text-xs text-gray-500 leading-normal font-semibold mt-1">
                Notre comptoir physique est ouvert du lundi au samedi pour toutes les démonstrations de matériel (kits solaires, onduleurs, serveurs).
              </p>
            </div>

            <div className="space-y-2 text-xs font-semibold text-gray-600">
              <div className="flex items-center gap-2"><Phone size={14} className="text-orange-500" /> <span className="font-mono">+243 971 234 567</span></div>
              <div className="flex items-center gap-2"><Mail size={14} className="text-orange-500" /> <span>support@goobol.com</span></div>
              <div className="flex items-center gap-2"><MapPin size={14} className="text-orange-500" /> <span>Avenue de la Paix, N° 14, Q. Les Volcans, Goma</span></div>
            </div>
          </div>

          {/* Formulaire à droite */}
          <form onSubmit={handleSupportSubmit} className="lg:col-span-7 space-y-4 text-xs font-medium text-gray-700 w-full">
            <h3 className="text-sm font-black uppercase text-slate-800 border-b pb-2">Rédiger un ticket d'assistance</h3>
            
            {errorMsg && (
              <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3 rounded-xl flex items-center gap-1.5 font-bold">
                <AlertCircle size={14}/> {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 mb-1">Catégorie du problème *</label>
                <select 
                  value={supportForm.sujet}
                  onChange={(e) => setSupportForm({...supportForm, sujet: e.target.value})}
                  className="w-full border rounded-xl px-3 py-2 bg-slate-50 font-bold outline-none cursor-pointer"
                >
                  <option value="logistique">Logistique & Retards de Livraison</option>
                  <option value="paiement">Paiement Mobile Money (M-Pesa / Airtel)</option>
                  <option value="litige">Arbitrage de Séquestre & Conflits</option>
                  <option value="autre">Assistance technique Générale</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-gray-400">Message explicatif détaillé *</label>
              <textarea 
                rows="4" 
                required
                value={supportForm.message}
                onChange={(e) => setSupportForm({...supportForm, message: e.target.value})}
                placeholder="Décrivez précisément votre problème technique, référence de commande ou question d'arbitrage..."
                className="w-full border rounded-xl p-3 outline-none focus:ring-1 focus:ring-orange-400 bg-slate-50 transition-all font-semibold"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={submitting}
              className="bg-[#232f3e] hover:bg-slate-800 text-white font-bold py-2 px-6 rounded-xl shadow transition-all flex items-center gap-1.5 outline-none text-xs"
            >
              <Send size={14}/> {submitting ? "Enregistrement de la demande..." : "Soumettre le ticket d'aide"}
            </button>
          </form>

        </div>

      </div>
    </div>
  );
}