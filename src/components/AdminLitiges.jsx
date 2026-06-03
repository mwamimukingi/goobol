import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, AlertTriangle, CheckCircle2, XCircle, Search, 
  RefreshCw, Palette, ShieldCheck, Scale, DollarSign, 
  MessageSquare, FileText, User, Store, ArrowRight, Gavel
} from 'lucide-react';
import { API_ENDPOINTS } from '../config/api.js';

export default function AdminLitiges() {
  const [loading, setLoading] = useState(true);
  const [themeColor, setThemeColor] = useState('slate'); // Thème dynamique
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Configuration API
  const LITIGES_API = API_ENDPOINTS.ADMIN_LITIGES;

  // États des données
  const [litiges, setLitiges] = useState([]);
  const [selectedLitige, setSelectedLitige] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous"); // Tous, ouvert, resolu_rembourse, resolu_paye

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (!session) { window.location.href = '/login'; return; }
    try {
      const u = JSON.parse(session);
      if (u.role !== 'super_admin' && u.role !== 'admin') { window.location.href = '/login'; return; }
    } catch { window.location.href = '/login'; return; }
    fetchLitiges();
  }, []);

  const fetchLitiges = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${LITIGES_API}?action=get_litiges`);
      const data = await res.json();
      if (data.success) {
        setLitiges(data.litiges);
      } else {
        loadFallbackLitiges();
      }
    } catch (err) {
      console.warn("API des litiges hors-ligne. Chargement des données d'arbitrage simulées.");
      loadFallbackLitiges();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackLitiges = () => {
    setLitiges([
      {
        id_litige: 1,
        code_commande: "GB-2026-10024",
        client_nom: "Mwami Mukingi Elisée",
        vendeur_nom: "Altech Énergie Sarl",
        produit_nom: "Générateur de Secours 5KVA - Diesel Silencieux",
        montant: 1200.00,
        raison: "Le générateur émet un bruit anormal supérieur à 85dB (non conforme aux 65dB de la fiche technique).",
        date_creation: "16 Mai 2026",
        statut_arbitrage: "ouvert",
        preuves_url: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=150"
      },
      {
        id_litige: 2,
        code_commande: "GB-2026-10045",
        client_nom: "Esdras Kabamba",
        vendeur_nom: "Kivu Tech Solution",
        produit_nom: "Convertisseur Pur Sinus 3000W",
        montant: 450.00,
        raison: "Colis déclaré livré par le transporteur mais non reçu à l'adresse du Quartier Himbi.",
        date_creation: "14 Mai 2026",
        statut_arbitrage: "ouvert",
        preuves_url: ""
      },
      {
        id_litige: 3,
        code_commande: "GB-2026-09941",
        client_nom: "Sarah Mapendo",
        vendeur_nom: "Altech Énergie Sarl",
        produit_nom: "Panneau Solaire 400W Monocristallin",
        montant: 180.00,
        raison: "Fissure constatée sur le cadre en aluminium lors de la mise à disposition.",
        date_creation: "10 Mai 2026",
        statut_arbitrage: "resolu_rembourse",
        preuves_url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=150"
      }
    ]);
  };

  // ================= RESOLUTION ADMINISTRATIVE DE LITIGE =================

  const handleResolveArbitrage = async (idLitige, actionArbitre) => {
    // actionArbitre : 'rembourser' ou 'payer_vendeur'
    const newStatut = actionArbitre === 'rembourser' ? 'resolu_rembourse' : 'resolu_paye';
    
    // UI Optimiste
    setLitiges(litiges.map(l => l.id_litige === idLitige ? { ...l, statut_arbitrage: newStatut } : l));
    if (selectedLitige && selectedLitige.id_litige === idLitige) {
      setSelectedLitige({ ...selectedLitige, statut_arbitrage: newStatut });
    }

    const resolutionMsg = actionArbitre === 'rembourser' 
      ? "Arbitrage rendu : Acheteur remboursé via Mobile Money." 
      : "Arbitrage rendu : Séquestre débloqué et transféré au vendeur.";
    showSuccessToast(resolutionMsg);

    try {
      const response = await fetch(`${LITIGES_API}?action=resolve_litige`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_litige: idLitige, decision: actionArbitre })
      });
      const data = await response.json();
      if (!data.success) {
        fetchLitiges(); // Recharger en cas d'erreur de synchronisation
      }
    } catch (err) {
      console.warn("Décision enregistrée localement (Mode Démo).");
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
      case 'blue': return { primary: 'bg-[#1d4ed8]', text: 'text-[#1d4ed8]', lightBg: 'bg-blue-50', hover: 'hover:bg-[#1d4ed8]/90', focusRing: 'focus:ring-[#1d4ed8]' };
      case 'slate':
      default: return { primary: 'bg-[#1e293b]', text: 'text-[#1e293b]', lightBg: 'bg-slate-100', hover: 'hover:bg-[#1e293b]/90', focusRing: 'focus:ring-[#1e293b]' };
    }
  };
  const theme = getTheme();

  // Filtrage des dossiers
  const filteredLitiges = litiges.filter(l => {
    const matchesSearch = l.code_commande.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.client_nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          l.vendeur_nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "Tous" || l.statut_arbitrage === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800 flex">
      
      {/* TOAST DE SUCCÈS */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* BARRE LATÉRALE DE CONTRÔLE */}
      <aside className={`w-64 ${theme.primary} text-white flex flex-col justify-between hidden md:flex shrink-0 transition-colors duration-300 shadow-xl`}>
        <div>
          <div className="h-16 px-6 border-b border-white/10 flex items-center gap-3">
            <Scale size={24} className="text-white/90" />
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none">Goobol SI</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Tribunal d'Arbitrage</span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold bg-white/20 shadow-inner text-white text-left">
              <Scale size={18} /> Litiges & Séquestres
            </button>
            <div className="pt-4 mt-4 border-t border-white/10">
              <div className="px-3 pb-2 text-[10px] uppercase font-black text-white/50 tracking-wider">Réglages Thème</div>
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

      {/* ZONE DE TRAVAIL CENTRALE */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 font-mono">SI / GOOBOL /</span>
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-700">Arbitrage des Litiges et Décisions de Séquestre</h2>
          </div>
          <button onClick={fetchLitiges} className="p-2 text-gray-400 hover:text-gray-900 transition-colors" title="Actualiser la liste">
            <RefreshCw size={16} />
          </button>
        </header>

        {/* Corps central défilant */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* BARRE DE RECHERCHE & FILTRAGE */}
            <div className="bg-white p-5 rounded-2xl border shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher par commande, acheteur, vendeur..."
                  className={`w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none transition-all ${theme.focusRing} focus:ring-1 focus:bg-white`}
                />
              </div>

              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs outline-none bg-white cursor-pointer"
              >
                <option value="Tous">Tous les statuts d'arbitrage</option>
                <option value="ouvert">En attente de verdict (Ouverts)</option>
                <option value="resolu_rembourse">Résolu - Acheteur Remboursé</option>
                <option value="resolu_paye">Résolu - Vendeur Crédité</option>
              </select>
            </div>

            {/* GRILLE INTERACTIVE : LISTE DES DOSSIERS & DETAILS EN SATELLITE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* PANNEAU DE GAUCHE : LISTE DES LITIGES (7 COLONNES) */}
              <div className="lg:col-span-7 bg-white border rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4 border-b bg-gray-50/50">
                  <h3 className="text-xs font-black uppercase text-gray-800">Dossiers de litiges ouverts à Goma</h3>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {filteredLitiges.map((l) => (
                    <div 
                      key={l.id_litige} 
                      onClick={() => setSelectedLitige(l)}
                      className={`p-5 cursor-pointer transition-all flex justify-between items-start hover:bg-slate-50/70 ${selectedLitige && selectedLitige.id_litige === l.id_litige ? 'bg-slate-100/80 border-l-4 border-l-slate-800' : ''}`}
                    >
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-gray-900">{l.code_commande}</span>
                          <span className={`px-2 py-0.5 rounded-[5px] text-[9px] font-black uppercase ${
                            l.statut_arbitrage === 'ouvert' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          }`}>
                            {l.statut_arbitrage === 'ouvert' ? 'En attente' : 'Régularisé'}
                          </span>
                        </div>
                        <p className="text-gray-500 font-semibold flex items-center gap-1">
                          <User size={12}/> {l.client_nom} <ArrowRight size={10}/> <Store size={12}/> {l.vendeur_nom}
                        </p>
                        <p className="text-gray-400 font-semibold line-clamp-1 italic">"{l.raison}"</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono font-black text-slate-900 block">{l.montant},00 $</span>
                        <span className="text-[10px] text-gray-400 font-mono">{l.date_creation}</span>
                      </div>
                    </div>
                  ))}

                  {filteredLitiges.length === 0 && (
                    <div className="p-8 text-center text-xs text-gray-400 font-bold">Aucun dossier de conflit à auditer.</div>
                  )}
                </div>
              </div>

              {/* PANNEAU DE DROITE : CENTRE DE VERDICT & PREUVES (5 COLONNES) */}
              <div className="lg:col-span-5">
                {selectedLitige ? (
                  <div className="bg-white border rounded-2xl p-6 shadow-sm space-y-5 animate-in fade-in duration-150">
                    
                    {/* Header du dossier */}
                    <div className="border-b pb-3 space-y-1">
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Arbitrage global de transaction</span>
                      <h4 className="text-sm font-black text-gray-900">Dossier Commande #{selectedLitige.code_commande}</h4>
                    </div>

                    {/* Explications et Raisons */}
                    <div className="space-y-2 text-xs font-semibold">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 text-slate-700">
                        <p className="text-slate-400 font-black uppercase text-[10px]">Déclaration de l'Acheteur :</p>
                        <p className="leading-relaxed italic">"{selectedLitige.raison}"</p>
                      </div>

                      {/* Éléments financiers en suspens */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="border p-3 rounded-xl bg-slate-50/50">
                          <p className="text-slate-400 text-[10px] uppercase font-black">Fonds sous séquestre</p>
                          <p className="font-mono font-black text-slate-900 text-sm">{selectedLitige.montant},00 $</p>
                        </div>
                        <div className="border p-3 rounded-xl bg-slate-50/50">
                          <p className="text-slate-400 text-[10px] uppercase font-black">Matériel en litige</p>
                          <p className="font-bold text-slate-900 truncate">{selectedLitige.produit_nom}</p>
                        </div>
                      </div>
                    </div>

                    {/* Preuves visuelles si existantes */}
                    {selectedLitige.preuves_url && (
                      <div className="space-y-2 text-xs font-semibold">
                        <p className="text-slate-400 text-[10px] uppercase font-black flex items-center gap-1">
                          <FileText size={12}/> Preuve visuelle soumise par le client :
                        </p>
                        <div className="w-full h-32 bg-slate-100 rounded-xl overflow-hidden border">
                          <img src={selectedLitige.preuves_url} alt="Preuve" className="w-full h-full object-cover" />
                        </div>
                      </div>
                    )}

                    {/* Console de Décision Administrative (Verdict) */}
                    {selectedLitige.statut_arbitrage === 'ouvert' ? (
                      <div className="pt-4 border-t border-dashed space-y-3">
                        <p className="text-xs font-black text-slate-800 flex items-center gap-1">
                          <Gavel size={14}/> Rendre une décision de justice commerciale :
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button 
                            onClick={() => handleResolveArbitrage(selectedLitige.id_litige, 'rembourser')}
                            className="bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-700 font-bold text-xs py-2 rounded-xl transition-all"
                          >
                            Rembourser l'Acheteur
                          </button>
                          <button 
                            onClick={() => handleResolveArbitrage(selectedLitige.id_litige, 'payer_vendeur')}
                            className={`text-white font-bold text-xs py-2 rounded-xl shadow transition-all ${theme.primary} ${theme.hover}`}
                          >
                            Libérer pour le Vendeur
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-4 border-t border-dashed flex items-center gap-2 text-emerald-800 bg-emerald-50 border-emerald-100 p-3 rounded-xl text-xs font-bold">
                        <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                        <span>Ce litige a été résolu de manière définitive par arbitrage administratif.</span>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="bg-slate-50 border-2 border-dashed rounded-2xl p-12 text-center text-xs text-gray-400 font-bold h-64 flex flex-col justify-center items-center gap-2">
                    <Scale size={24} className="text-gray-300" />
                    <span>Sélectionnez un dossier de conflit à gauche pour auditer les preuves et rendre votre décision.</span>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}