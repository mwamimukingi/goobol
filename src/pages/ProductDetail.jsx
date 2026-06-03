import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, CheckCircle, Star, MessageSquare, Send, X, 
  Store, ShieldCheck, Truck, ShieldAlert, Info, HelpCircle 
} from 'lucide-react';
import { StarRating } from '../Home.jsx';
import { apiFetch } from '../utils/api';

export default function ProductDetail({ selectedProduct, isAddedToCart, addToCart, navigateTo }) {
  const [activeTab, setActiveTab] = useState('description');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Configuration de l'API de chat unifiée
  const API_CHAT_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/chat_client_api.php';
  const idClientActuel = 1; // ID de session simulé

  // Formater le prix pour afficher les centimes en petit
  const priceParts = Number(selectedProduct.price || selectedProduct.prix || 0).toFixed(2).split('.');
  const dollars = priceParts[0];
  const cents = priceParts[1];

  // --- SYNCHRONISATION DU CHAT DYNAMIQUE ---
  useEffect(() => {
    if (isChatOpen && selectedProduct) {
      loadChatHistory();
    }
  }, [isChatOpen, selectedProduct]);

  // Faire défiler automatiquement vers le bas à chaque nouveau message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const loadChatHistory = async () => {
    try {
      const boutiqueId = selectedProduct.boutique_id || 1;
      const data = await apiFetch(`${API_CHAT_URL}?action=get_messages&client_id=${idClientActuel}&boutique_id=${boutiqueId}`);
      if (data.success) {
        setChatMessages(data.messages);
      } else {
        loadFallbackChat();
      }
    } catch (err) {
      console.error("Échec du chargement de l'historique de chat :", err.message);
      loadFallbackChat();
    }
  };

  const loadFallbackChat = () => {
    const nomBoutique = selectedProduct.nom_boutique || "Altech Énergie Sarl";
    setChatMessages([
      { 
        id: 1, 
        sender: 'vendeur', 
        message: `Bonjour ! Bienvenue chez ${nomBoutique}. Je suis le responsable technique. Comment puis-je vous aider pour ce produit (${selectedProduct.title || selectedProduct.nom}) ?`, 
        time: "Maintenant" 
      }
    ]);
  };

  // Envoi d'un message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'client',
      message: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    const messageToSend = inputMessage;
    setInputMessage("");

    // Appel à l'API PHP de chat
    try {
      const boutiqueId = selectedProduct.boutique_id || 1;
      await apiFetch(`${API_CHAT_URL}?action=send_message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: idClientActuel,
          boutique_id: boutiqueId,
          sender: 'client',
          message: messageToSend
        })
      });
    } catch (err) {
      console.error("Échec de l'envoi du message :", err.message);
    }

    // Réponse automatique simulée du vendeur (Idéal pour les démonstrations de soutenance !)
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "Merci pour votre message. Nous disposons de ce matériel en stock dans notre dépôt de Goma (Av. Les Volcans). Souhaitez-vous planifier une démonstration technique ?";
      
      if (messageToSend.toLowerCase().includes("prix") || messageToSend.toLowerCase().includes("reduction") || messageToSend.toLowerCase().includes("discuter")) {
        replyText = "Nos prix affichés sur Goobol sont déjà négociés au meilleur taux. Néanmoins, pour des achats groupés, nous pouvons appliquer une remise commerciale. Discutons-en au comptoir !";
      } else if (messageToSend.toLowerCase().includes("garantie") || messageToSend.toLowerCase().includes("panne")) {
        replyText = "Ce matériel bénéficie d'une garantie officielle de 12 mois. En cas de problème, notre équipe d'ingénieurs à Goma assure un service après-vente (SAV) rapide à domicile.";
      }

      const vendorReply = {
        id: Date.now() + 1,
        sender: 'vendeur',
        message: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, vendorReply]);
    }, 1500);
  };

  return (
    <div className="bg-[#eaeded] min-h-screen py-6 px-4 md:px-8 font-sans antialiased text-black animate-in fade-in duration-200">
      
      {/* ALERTE D'AJOUT AU PANIER */}
      {isAddedToCart && (
        <div className="fixed top-20 right-4 bg-emerald-600 text-white font-bold text-xs px-5 py-3.5 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle size={16} /> Produit ajouté au panier d'achat !
        </div>
      )}

      <div className="max-w-[1500px] mx-auto space-y-6">
        
        {/* BOUTON RETOUR STYLE BREADCRUMBS */}
        <button 
          onClick={() => navigateTo('home')} 
          className="text-xs font-semibold text-[#007185] hover:text-[#c45500] hover:underline flex items-center gap-1 bg-white px-4 py-2 rounded-lg border shadow-xs transition-colors"
        >
          <ArrowLeft size={14} /> Retour à la vitrine principale
        </button>

        {/* CONTAINER MAJEUR TRIPTYQUE */}
        <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLONNE GAUCHE : VISIONNEUSE ET CERTIFICATIONS (4 colonnes) */}
          <div className="lg:col-span-4 space-y-6 flex flex-col items-center">
            <div className="w-full h-80 bg-gray-50 border border-gray-100 rounded-xl p-6 flex justify-center items-center relative overflow-hidden mix-blend-multiply">
              <img 
                src={selectedProduct.image || selectedProduct.image_url} 
                alt={selectedProduct.title || selectedProduct.nom} 
                className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500" 
              />
            </div>

            {/* Badges de confiance */}
            <div className="w-full bg-slate-50 border p-4 rounded-xl space-y-2.5 text-xs text-gray-600">
              <h4 className="font-extrabold text-slate-800 uppercase text-[10px] tracking-wider">Garantie d'acquisition Goobol</h4>
              <div className="flex gap-2 items-start leading-snug">
                <ShieldCheck size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <p><strong>Fonds sécurisés en séquestre :</strong> L'argent reste protégé jusqu'à ce que vous validiez la conformité du matériel.</p>
              </div>
            </div>
          </div>

          {/* COLONNE CENTRE : INFORMATIONS TECHNIQUES & ONGLETS (5 colonnes) */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">
                {selectedProduct.title || selectedProduct.nom}
              </h1>
              <p className="text-xs text-[#007185] font-semibold mt-1">
                Catégorie : <span className="underline cursor-pointer">{selectedProduct.category || selectedProduct.categorie}</span>
              </p>
            </div>

            {/* Notation étoilée */}
            <div className="flex items-center gap-2">
              <StarRating rating={selectedProduct.rating || 4.5} reviews={selectedProduct.reviews || 82} />
            </div>

            <hr className="border-gray-100" />

            {/* Séparateur de prix grand format style Amazon */}
            <div className="flex items-start text-black">
              <span className="text-xs font-semibold mt-1 mr-0.5">$</span>
              <span className="text-4xl font-extrabold leading-none">{dollars}</span>
              <span className="text-xs font-semibold mt-1 ml-0.5">{cents}</span>
            </div>

            {/* INFORMATIONS VENDEUR */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs font-semibold text-gray-600">
                <Store size={18} className="text-slate-400" />
                <div>
                  <p className="text-[9px] text-gray-400 uppercase font-black tracking-wider leading-none">Boutique partenaire</p>
                  <p className="text-sm font-bold text-gray-900 mt-1">{selectedProduct.nom_boutique || "Partenaire Agrée Goobol"}</p>
                </div>
              </div>
              {selectedProduct.plan_vendeur === 'pro' && (
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-black uppercase px-2 py-1 rounded flex items-center gap-1">
                  <ShieldCheck size={12} /> Certifié Pro
                </span>
              )}
            </div>

            {/* SYSTÈME D'ONGLETS INTERACTIFS */}
            <div className="space-y-4">
              <div className="flex border-b text-xs font-bold uppercase tracking-wider">
                <button 
                  onClick={() => setActiveTab('description')} 
                  className={`pb-2.5 px-4 border-b-2 transition-all outline-none ${activeTab === 'description' ? 'border-[#e47911] text-[#e47911]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Description
                </button>
                <button 
                  onClick={() => setActiveTab('fiche')} 
                  className={`pb-2.5 px-4 border-b-2 transition-all outline-none ${activeTab === 'fiche' ? 'border-[#e47911] text-[#e47911]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Fiche Technique
                </button>
              </div>

              {/* Contenu de l'onglet Description */}
              {activeTab === 'description' && (
                <p className="text-xs text-gray-600 leading-relaxed font-medium animate-in fade-in duration-200">
                  {selectedProduct.description || "Aucune description détaillée n'a encore été fournie pour cette référence d'équipement par le marchand partenaire."}
                </p>
              )}

              {/* Contenu de l'onglet Fiche technique */}
              {activeTab === 'fiche' && (
                <div className="border border-gray-150 rounded-lg overflow-hidden text-xs animate-in fade-in duration-200">
                  <table className="w-full text-left text-gray-600 divide-y divide-gray-100">
                    <tbody className="divide-y divide-gray-100 font-medium">
                      <tr className="bg-slate-50/50"><td className="p-2.5 font-bold text-gray-900 w-1/3">Référence</td><td className="p-2.5 font-mono">GB-PRD-{selectedProduct.id}</td></tr>
                      <tr><td className="p-2.5 font-bold text-gray-900">Catégorie</td><td className="p-2.5">{selectedProduct.category || selectedProduct.categorie}</td></tr>
                      <tr className="bg-slate-50/50"><td className="p-2.5 font-bold text-gray-900">État de livraison</td><td className="p-2.5 text-emerald-700 font-bold">Immédiatement disponible à Goma</td></tr>
                      <tr><td className="p-2.5 font-bold text-gray-900">Origine</td><td className="p-2.5">Importation officielle certifiée</td></tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>

          {/* COLONNE DROITE : BOÎTE D'ACHAT ET BOUTON DE CHAT (3 colonnes) */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-gray-200 p-5 shadow-xs rounded-sm space-y-4 text-xs font-semibold text-gray-600">
              
              <div className="flex items-baseline justify-between">
                <span className="text-slate-500">Sous-total :</span>
                <span className="text-lg font-black font-mono text-black">${Number(selectedProduct.price || selectedProduct.prix || 0).toFixed(2)}</span>
              </div>

              <div className="text-emerald-700 font-bold flex items-center gap-1.5"><Truck size={14} /> Disponible en stock à Goma</div>
              <p className="text-slate-400 font-medium leading-relaxed">Commandez dès aujourd'hui pour une mise à disposition ou livraison planifiée demain.</p>

              <hr className="border-gray-100" />

              {/* Boutons d'achats */}
              <button 
                onClick={() => addToCart(selectedProduct, 1)}
                className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black font-bold py-2.5 rounded-full shadow-sm border border-[#fcd200] transition-colors text-center outline-none"
              >
                Ajouter au panier
              </button>

              {/* BOUTON CHAT AVEC LE PROPRIÉTAIRE */}
              <button 
                onClick={() => setIsChatOpen(true)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-full shadow-sm transition-all flex items-center justify-center gap-2 outline-none"
              >
                <MessageSquare size={14} className="text-orange-400" /> Discuter avec le vendeur
              </button>

            </div>
          </div>

        </div>

      </div>

      {/* ================= TIROIR DE CHAT FLUIDE (CHAT DRAWER AVEC LE VENDEUR) ================= */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex animate-in fade-in duration-200">
          
          {/* Arrière-plan flouté sombre */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" onClick={() => setIsChatOpen(false)}></div>
          
          {/* Fenêtre de chat de Droite */}
          <div className="relative ml-auto bg-white w-full max-w-[400px] h-full flex flex-col shadow-2xl z-50 animate-slideRight text-gray-800">
            
            {/* Header du Chat */}
            <div className="bg-[#232f3e] text-white p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 relative">
                  <Store size={18} />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-tight">{selectedProduct.nom_boutique || "Altech Énergie Sarl"}</h3>
                  <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5"><ShieldCheck size={10}/> Vendeur certifié</p>
                </div>
              </div>
              
              <button onClick={() => setIsChatOpen(false)} className="text-white hover:text-orange-400 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Corps du Chat défilant */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-thin">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex flex-col max-w-[80%] ${msg.sender === 'client' ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                  <div className={`p-3 rounded-2xl text-xs font-semibold leading-normal shadow-xs ${
                    msg.sender === 'client' ? 'bg-[#e47911] text-white rounded-tr-none' : 'bg-white text-slate-800 rounded-tl-none border'
                  }`}>
                    {msg.message}
                  </div>
                  <span className="text-[9px] text-gray-400 font-bold font-mono mt-1 px-1">{msg.time}</span>
                </div>
              ))}
              
              {/* Indicateur de saisie en cours */}
              {isTyping && (
                <div className="flex items-center gap-1 bg-white p-3 rounded-2xl rounded-tl-none border mr-auto max-w-[80%]">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Champ d'écriture */}
            <form onSubmit={handleSendMessage} className="p-3 border-t flex gap-2 bg-white shrink-0">
              <input 
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Posez votre question sur cet équipement..."
                className="flex-1 border rounded-full px-4 py-2 text-xs outline-none focus:ring-1 focus:ring-orange-400 bg-gray-50 text-black transition-all"
              />
              <button 
                type="submit"
                className="bg-[#e47911] hover:bg-[#c45500] text-white rounded-full p-2 flex items-center justify-center transition-colors"
              >
                <Send size={16} />
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}