import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Store, ShieldCheck, DollarSign, Package, Percent, 
  CheckCircle2, TrendingUp, Layers, Plus, Edit3, 
  Trash2, Eye, ShoppingBag, Truck, MapPin, 
  Upload, Save, AlertCircle, X, ArrowUpRight, 
  Sparkles, Megaphone, FileText, MessageSquare, Download, Share2
} from 'lucide-react';

export default function DashboardVendeurPro() {
  const [activeSubTab, setActiveSubTab] = useState('marketing');
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState("");
  const [themeColor, setThemeColor] = useState('emerald'); // Couleur par défaut des comptes PRO : Émeraude

  const PRO_API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/vendeur_pro_api.php';

  // Session Pro
  const [vendorShop, setVendorShop] = useState({
    id: 1,
    nom: "Altech Énergie Sarl",
    forfait: "pro"
  });

  // ================= DONNÉES EXCLUSIVES PRO =================
  const [campaigns, setCampaigns] = useState([]);
  const [supportMessages, setSupportMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // Modale Campagne Pub
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [campaignForm, setCampaignForm] = useState({
    titre: '',
    produit_id: '',
    budget: '',
    image_pub_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200'
  });

  // Catalogue de produits du vendeur (pour lier à la pub)
  const [myProducts, setMyProducts] = useState([
    { id: 1, nom: "Générateur de Secours 5KVA", prix: 1200, stock: 4 },
    { id: 2, nom: "Panneau Solaire 400W Monocristallin", prix: 180, stock: 15 },
    { id: 3, nom: "Convertisseur Pur Sinus 3000W", prix: 450, stock: 2 }
  ]);

  useEffect(() => {
    fetchProData();
  }, []);

  const fetchProData = async () => {
    setLoading(true);
    try {
      // 1. Récupération des campagnes publicitaires actives
      const resCamp = await fetch(`${PRO_API_URL}?action=get_campaigns&boutique_id=${vendorShop.id}`);
      const dataCamp = await resCamp.json();
      if (dataCamp.success) {
        setCampaigns(dataCamp.campaigns);
      } else {
        loadFallbackCamp();
      }

      // 2. Récupération du chat de support technique
      const resChat = await fetch(`${PRO_API_URL}?action=get_support_chat&boutique_id=${vendorShop.id}`);
      const dataChat = await resChat.json();
      if (dataChat.success) {
        setSupportMessages(dataChat.messages);
      } else {
        loadFallbackChat();
      }
    } catch (err) {
      console.warn("API Pro hors-ligne. Chargement des modules Premium locaux.");
      loadFallbackCamp();
      loadFallbackChat();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackCamp = () => {
    setCampaigns([
      { id: 101, titre: "Grande Promo Énergie Solaire Goma", produit_nom: "Panneau Solaire 400W", budget: 150, visites: 420, clics: 85, statut: "active", image_pub_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200" },
      { id: 102, titre: "Générateurs Secours Diesel Pro", produit_nom: "Générateur de Secours 5KVA", budget: 300, visites: 120, clics: 18, statut: "en_attente", image_pub_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200" }
    ]);
  };

  const loadFallbackChat = () => {
    setSupportMessages([
      { id: 1, auteur: "support", message: "Bonjour Altech Énergie ! Comment l'équipe Goobol peut-elle vous aider aujourd'hui ?", heure: "Hier, 14:30" },
      { id: 2, auteur: "vendeur", message: "Bonjour, notre forfait Pro est bien actif, mais nous aimerions savoir comment ajuster notre bannière publicitaire.", heure: "Hier, 14:35" },
      { id: 3, auteur: "support", message: "C'est très simple. Allez dans l'onglet 'Campagnes Marketing' de votre Dashboard Pro pour soumettre une nouvelle image. Notre équipe technique la valide en moins de 2 heures !", heure: "Hier, 14:40" }
    ]);
  };

  // ================= ACTIONS MARKETING EXCLUSIVES PRO =================
  const handleCreateCampaign = async (e) => {
    e.preventDefault();
    const targetProduct = myProducts.find(p => p.id === Number(campaignForm.produit_id)) || { nom: "Équipement Solaire" };
    
    const newCamp = {
      id: Date.now(),
      titre: campaignForm.titre,
      produit_id: campaignForm.produit_id,
      produit_nom: targetProduct.nom,
      budget: Number(campaignForm.budget),
      visites: 0,
      clics: 0,
      statut: "en_attente",
      image_pub_url: campaignForm.image_pub_url
    };

    setCampaigns([...campaigns, newCamp]);
    setIsModalOpen(false);
    showSuccessToast("Votre campagne publicitaire a été enregistrée et transmise pour validation !");

    try {
      await fetch(`${PRO_API_URL}?action=create_campaign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          boutique_id: vendorShop.id,
          titre: campaignForm.titre,
          produit_id: campaignForm.produit_id,
          budget: campaignForm.budget,
          image_pub_url: campaignForm.image_pub_url
        })
      });
    } catch (err) {
      console.warn("Campagne enregistrée localement (Démo).");
    }
  };

  // ================= ACTIONS SERVICE CLIENTS PRO (LIVE CHAT) =================
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMsg = {
      id: Date.now(),
      auteur: "vendeur",
      message: newMessage,
      heure: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setSupportMessages([...supportMessages, userMsg]);
    const savedMsg = newMessage;
    setNewMessage("");

    try {
      await fetch(`${PRO_API_URL}?action=send_support_message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          boutique_id: vendorShop.id,
          auteur: 'vendeur',
          message: savedMsg
        })
      });
    } catch (err) {
      console.warn("Message stocké localement.");
    }
  };

  // ================= EXPORTS DES RAPPORTS COMPTABLES PRO =================
  const handleExportData = (format) => {
    showSuccessToast(`Exportation du fichier COMPTABILITE_${vendorShop.nom.toUpperCase()}.${format} en cours...`);
    // Simulation de téléchargement
    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "#";
      link.setAttribute("download", `comptabilite_${format}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1500);
  };

  const showSuccessToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Thème dynamique
  const getTheme = () => {
    switch (themeColor) {
      case 'orange': return { primary: 'bg-[#e47911]', text: 'text-[#e47911]', lightBg: 'bg-orange-50', hover: 'hover:bg-[#e47911]/95', focusRing: 'focus:ring-[#e47911]' };
      case 'blue': return { primary: 'bg-[#1a56db]', text: 'text-[#1a56db]', lightBg: 'bg-blue-50', hover: 'hover:bg-[#1a56db]/95', focusRing: 'focus:ring-[#1a56db]' };
      case 'slate': return { primary: 'bg-[#1e293b]', text: 'text-[#1e293b]', lightBg: 'bg-slate-100', hover: 'hover:bg-[#1e293b]/95', focusRing: 'focus:ring-[#1e293b]' };
      case 'emerald':
      default: return { primary: 'bg-[#057a55]', text: 'text-[#057a55]', lightBg: 'bg-emerald-50', hover: 'hover:bg-[#057a55]/95', focusRing: 'focus:ring-[#057a55]' };
    }
  };
  const theme = getTheme();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex flex-col">
      
      {/* FLOATING TOAST NOTIFICATION */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* HEADER PROFESSIONNEL PREMIUM */}
      <header className="bg-[#111827] px-6 py-3 flex items-center justify-between text-white shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-baseline">
            <span className="text-xl font-black tracking-tighter text-white">goobol</span>
            <span className="text-xs font-bold text-emerald-400 ml-0.5">pro</span>
          </Link>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-500/20">
            <Sparkles size={14} /> Espace Premium : {vendorShop.nom}
          </div>
        </div>
        <Link to="/dashboard-vendeur" className="text-xs font-bold text-slate-400 hover:text-white transition-colors">
          Retour console Standard
        </Link>
      </header>

      {/* ZONE DE PILOTAGE */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 w-full">
        
        {/* BARRE DE SÉLECTION EXCLUSIVE PRO (3 COLONNES) */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-1 h-fit">
          <div className="px-3 pb-3 border-b mb-2 flex items-center gap-1.5">
            <Sparkles className="text-emerald-500" size={16} />
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Outils Avancés Pro</span>
          </div>
          
          <button onClick={() => setActiveSubTab('marketing')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'marketing' ? 'bg-[#057a55] text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Megaphone size={16} /> Campagnes Marketing
          </button>
          <button onClick={() => setActiveSubTab('comptabilite')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'comptabilite' ? 'bg-[#057a55] text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}>
            <FileText size={16} /> Rapports Comptables
          </button>
          <button onClick={() => setActiveSubTab('chat_support')} className={`w-full text-left text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2.5 transition-all ${activeSubTab === 'chat_support' ? 'bg-[#057a55] text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}>
            <MessageSquare size={16} /> Chat Support Technique
          </button>

          <div className="pt-4 mt-4 border-t border-slate-100">
            <div className="px-3 pb-2 text-[10px] uppercase font-black text-slate-400 tracking-wider">Couleur Cabinet</div>
            <div className="flex gap-2 px-3">
              {['emerald', 'blue', 'orange', 'slate'].map((col) => (
                <button 
                  key={col} 
                  onClick={() => setThemeColor(col)} 
                  className={`w-5 h-5 rounded-full border border-slate-200 transition-transform ${
                    col === 'emerald' ? 'bg-emerald-600' : col === 'blue' ? 'bg-blue-600' : col === 'orange' ? 'bg-orange-500' : 'bg-slate-700'
                  } ${themeColor === col ? 'scale-115 ring-2 ring-emerald-300 ring-offset-1' : ''}`}
                />
              ))}
            </div>
          </div>
        </aside>

        {/* WORKSPACE CENTRAL (9 COLONNES) */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* MODULE A : MARKETING ET CAMPAGNES BANNIERES */}
          {activeSubTab === 'marketing' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <h2 className="text-sm font-black uppercase text-slate-800 flex items-center gap-1.5">
                    <Megaphone size={18} className="text-emerald-600"/> Campagnes de Publicité
                  </h2>
                  <p className="text-[11px] text-slate-400 font-semibold">Créez des bannières pour mettre vos équipements en avant sur la page d'accueil.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className={`text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm transition-all ${theme.primary} ${theme.hover}`}>
                  <Plus size={14}/> Lancer une Pub
                </button>
              </div>

              {/* Liste des bannières planifiées */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {campaigns.map((camp) => (
                  <div key={camp.id} className="border border-slate-100 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between bg-slate-50/50">
                    
                    {/* Image d'aperçu de la pub */}
                    <div className="h-28 w-full bg-slate-200 overflow-hidden relative">
                      <img src={camp.image_pub_url} alt={camp.titre} className="w-full h-full object-cover" />
                      <span className={`absolute top-2 right-2 text-[9px] font-black uppercase px-2 py-0.5 rounded shadow ${
                        camp.statut === 'active' ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {camp.statut === 'active' ? 'En cours de diffusion' : 'En attente validation'}
                      </span>
                    </div>

                    <div className="p-4 space-y-3">
                      <div>
                        <h4 className="text-xs font-black text-slate-800 line-clamp-1">{camp.titre}</h4>
                        <p className="text-[10px] text-slate-400 font-bold">Produit lié : {camp.produit_nom}</p>
                      </div>

                      {/* Compteur d'impact analytique */}
                      <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono font-bold bg-white p-2 rounded-lg border">
                        <div>
                          <p className="text-[9px] text-slate-400 font-sans uppercase">Budget</p>
                          <p className="text-slate-800">{camp.budget}$</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-sans uppercase">Vues</p>
                          <p className="text-slate-600">{camp.visites}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-400 font-sans uppercase">Clics</p>
                          <p className="text-emerald-600">{camp.clics}</p>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODULE B : COMPTABILITE ET EXPORT EXCLUSIF */}
          {activeSubTab === 'comptabilite' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6 animate-in fade-in duration-200 text-xs font-semibold">
              <div className="border-b pb-4">
                <h2 className="text-sm font-black uppercase text-slate-800 flex items-center gap-1.5">
                  <FileText size={18} className="text-emerald-600"/> Éditeur de rapports comptables
                </h2>
                <p className="text-[11px] text-slate-400 font-semibold">Exportez l'état comptable de vos transactions Mobile Money pour votre audit physique à Goma.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border p-5 rounded-2xl space-y-3 bg-slate-50/50">
                  <h4 className="font-black text-slate-800">Export analytique complet (CSV)</h4>
                  <p className="text-slate-500 leading-normal text-[11px]">Générez un tableau complet des articles vendus, dates, identités des clients et modes d'encaissement (M-Pesa/Airtel).</p>
                  <button onClick={() => handleExportData('csv')} className={`text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow transition-all ${theme.primary} ${theme.hover}`}>
                    <Download size={14}/> Télécharger en CSV
                  </button>
                </div>

                <div className="border p-5 rounded-2xl space-y-3 bg-slate-50/50">
                  <h4 className="font-black text-slate-800">Facturation & Historique Platform (PDF)</h4>
                  <p className="text-slate-500 leading-normal text-[11px]">Téléchargez vos justificatifs fiscaux et rapports de commissions (les retenues Goobol) pour votre gestion fiscale.</p>
                  <button onClick={() => handleExportData('pdf')} className={`text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow transition-all ${theme.primary} ${theme.hover}`}>
                    <Download size={14}/> Télécharger en PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODULE C : LIVE SUPPORT TECHNIQUE CHAT */}
          {activeSubTab === 'chat_support' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col h-[500px] animate-in fade-in duration-200">
              <div className="border-b pb-3 shrink-0">
                <h2 className="text-sm font-black uppercase text-slate-800 flex items-center gap-1.5">
                  <MessageSquare size={18} className="text-emerald-600"/> Support Technique Dédié Pro
                </h2>
                <p className="text-[11px] text-slate-400 font-semibold">Canal direct et prioritaire avec l'administration centrale de Goobol.</p>
              </div>

              {/* Bulle d'échange */}
              <div className="flex-1 overflow-y-auto space-y-4 p-2 bg-slate-50 border rounded-2xl scrollbar-thin">
                {supportMessages.map((msg) => (
                  <div key={msg.id} className={`flex flex-col max-w-sm ${msg.auteur === 'vendeur' ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                    <div className={`p-3 rounded-2xl text-xs font-semibold leading-normal ${
                      msg.auteur === 'vendeur' ? `${theme.primary} text-white rounded-tr-none` : 'bg-white border text-slate-700 rounded-tl-none shadow-xs'
                    }`}>
                      {msg.message}
                    </div>
                    <span className="text-[9px] text-slate-400 font-bold font-mono mt-1">{msg.heure}</span>
                  </div>
                ))}
              </div>

              {/* Champ d'écriture */}
              <form onSubmit={handleSendMessage} className="flex gap-2 shrink-0 border-t pt-2">
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Écrivez votre message d'assistance à l'équipe Goobol..." 
                  className={`flex-1 border border-slate-200 rounded-xl px-4 py-2 text-xs outline-none focus:ring-1 focus:bg-white bg-slate-50 transition-all ${theme.focusRing}`}
                />
                <button type="submit" className={`text-white font-bold text-xs px-6 rounded-xl shadow transition-all ${theme.primary} ${theme.hover}`}>
                  Envoyer
                </button>
              </form>
            </div>
          )}

        </main>
      </div>

      {/* ================= MODALE CREATION MARKETING PRO ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border shadow-xl w-full max-w-md p-6 space-y-4 relative animate-in zoom-in-95 duration-200 text-xs font-semibold">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={18}/></button>
            
            <div>
              <h3 className="text-sm font-black uppercase text-slate-900 flex items-center gap-1"><Sparkles size={16} className="text-emerald-500"/> Planifier une Campagne Pro</h3>
              <p className="text-slate-400 text-[11px]">Attirez plus d'acheteurs de Goma sur vos fiches d'équipements.</p>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div>
                <label className="block text-slate-500 mb-1">Titre d'accroche de la bannière *</label>
                <input required type="text" value={campaignForm.titre} onChange={(e) => setCampaignForm({...campaignForm, titre: e.target.value})} className="w-full border rounded-xl px-3 py-2 text-xs outline-none" placeholder="Ex: Énergie Non-Stop chez Altech !"/>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-500 mb-1">Produit à promouvoir *</label>
                  <select value={campaignForm.produit_id} onChange={(e) => setCampaignForm({...campaignForm, produit_id: e.target.value})} className="w-full border rounded-xl px-3 py-2 text-xs bg-white outline-none">
                    <option value="">Sélectionner</option>
                    {myProducts.map(p => <option key={p.id} value={p.id}>{p.nom}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">Budget ($) *</label>
                  <input required type="number" value={campaignForm.budget} onChange={(e) => setCampaignForm({...campaignForm, budget: e.target.value})} className="w-full border rounded-xl px-3 py-2 text-xs outline-none" placeholder="Ex: 150"/>
                </div>
              </div>
              <div>
                <label className="block text-slate-500 mb-1">URL de l'image de couverture publicitaire *</label>
                <input required type="text" value={campaignForm.image_pub_url} onChange={(e) => setCampaignForm({...campaignForm, image_pub_url: e.target.value})} className="w-full border rounded-xl px-3 py-2 text-xs outline-none"/>
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="border px-4 py-2 rounded-xl hover:bg-slate-50 text-slate-600 font-bold">Annuler</button>
                <button type="submit" className={`text-white font-bold px-5 py-2 rounded-xl shadow-sm transition-all ${theme.primary} ${theme.hover}`}>Lancer la Campagne</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}