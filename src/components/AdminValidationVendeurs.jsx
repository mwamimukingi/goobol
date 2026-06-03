import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, Users, Store, CheckCircle2, XCircle, 
  Search, AlertTriangle, FileText, DollarSign, 
  UserCheck, ShieldCheck, Mail, Phone, MapPin, Palette
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function AdminValidationVendeurs() {
  const [loading, setLoading] = useState(true);
  const [themeColor, setThemeColor] = useState('blue'); // Thème dynamique issu des paramètres
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const ADMIN_VENDEURS_API = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/admin_vendeurs_api.php';

  // États des données
  const [pendingVendors, setPendingVendors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlanFilter, setSelectedPlanFilter] = useState("Tous");

  useEffect(() => {
    fetchPendingVendors();
  }, []);

  const fetchPendingVendors = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await apiFetch(`${ADMIN_VENDEURS_API}?action=get_pending_vendors`);
      if (data.success) {
        setPendingVendors(data.vendors);
      } else {
        loadFallbackVendors();
      }
    } catch (err) {
      console.error("Échec du chargement des vendeurs en attente :", err.message);
      setErrorMsg("Impossible de charger les vendeurs. Mode démonstration actif.");
      loadFallbackVendors();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackVendors = () => {
    setPendingVendors([
      { 
        id_user: 10, 
        nom_vendeur: "Kivu Solar Tech", 
        email: "kivusolar@gmail.com", 
        telephone: "+243 994 851 223", 
        adresse: "Goma, Quartier Himbi, Av. de l'Université", 
        code_plan: "pro", 
        statut_compte: "en_attente_de_paiement",
        raison_sociale: "Kivu Solar Sarl",
        date: "16 Mai 2026"
      },
      { 
        id_user: 11, 
        nom_vendeur: "Goma Froid Sarlu", 
        email: "gomafroid@yahoo.fr", 
        telephone: "+243 812 345 678", 
        adresse: "Goma, Quartier Les Volcans, Av. du Port", 
        code_plan: "standard", 
        statut_compte: "en_attente_de_paiement",
        raison_sociale: "Goma Froid Distribution",
        date: "17 Mai 2026"
      }
    ]);
  };

  // ================= ACTION ADMINISTRATIVE : APPROBATION VENDEUR =================
  const handleApproveVendor = async (idUser, nomBoutique) => {
    const previousList = [...pendingVendors];
    
    // UI Optimiste : On retire le vendeur de la liste d'attente instantanément
    setPendingVendors(pendingVendors.filter(v => v.id_user !== idUser));
    showSuccessToast(`Le compte de la boutique "${nomBoutique}" a été approuvé et activé !`);

    try {
      const data = await apiFetch(`${ADMIN_VENDEURS_API}?action=approve_vendor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: idUser })
      });
      if (!data.success) {
        setPendingVendors(previousList);
        setErrorMsg(`Échec de l'approbation de "${nomBoutique}".`);
      }
    } catch (err) {
      setPendingVendors(previousList);
      setErrorMsg(`Erreur réseau lors de l'approbation : ${err.message}`);
    }
  };

  const handleRejectVendor = async (idUser, nomBoutique) => {
    if (!window.confirm(`Voulez-vous rejeter l'inscription de "${nomBoutique}" ?`)) return;

    const previousList = [...pendingVendors];
    setPendingVendors(pendingVendors.filter(v => v.id_user !== idUser));
    showSuccessToast(`L'inscription de "${nomBoutique}" a été rejetée.`);

    try {
      const data = await apiFetch(`${ADMIN_VENDEURS_API}?action=reject_vendor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: idUser })
      });
      if (!data.success) {
        setPendingVendors(previousList);
        setErrorMsg(`Échec du rejet de "${nomBoutique}".`);
      }
    } catch (err) {
      setPendingVendors(previousList);
      setErrorMsg(`Erreur réseau lors du rejet : ${err.message}`);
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
      case 'slate': return { primary: 'bg-[#1e293b]', text: 'text-[#1e293b]', lightBg: 'bg-slate-100', hover: 'hover:bg-[#1e293b]/90', focusRing: 'focus:ring-[#1e293b]' };
      case 'blue': 
      default: return { primary: 'bg-[#1d4ed8]', text: 'text-[#1d4ed8]', lightBg: 'bg-blue-50', hover: 'hover:bg-[#1d4ed8]/90', focusRing: 'focus:ring-[#1d4ed8]' };
    }
  };
  const theme = getTheme();

  // Filtrage
  const filteredVendors = pendingVendors.filter(v => {
    const matchesSearch = v.nom_vendeur.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = selectedPlanFilter === 'Tous' || v.code_plan === selectedPlanFilter;
    return matchesSearch && matchesPlan;
  });

  if (loading) return <div className="min-h-screen flex justify-center items-center font-bold text-gray-500">Chargement du module d'approbation...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800 flex">
      
      {/* TOAST DE SUCCÈS */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* BARRE LATÉRALE */}
      <aside className={`w-64 ${theme.primary} text-white flex flex-col justify-between hidden md:flex shrink-0 transition-colors duration-300 shadow-xl`}>
        <div>
          <div className="h-16 px-6 border-b border-white/10 flex items-center gap-3">
            <ShieldAlert size={24} className="text-white/90" />
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none">Goobol SI</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Super Admin</span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <Link to="/admin" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold hover:bg-white/10 text-white/80 transition-all">
              <Users size={18} /> Base Utilisateurs
            </Link>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold bg-white/20 shadow-inner text-white text-left">
              <UserCheck size={18} /> Approbations Commerces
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

      {/* CONTENU CENTRAL */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 font-mono">SYS /</span>
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-700">Approbation des dossiers et activations de boutiques</h2>
          </div>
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
                  placeholder="Rechercher par nom de boutique ou email..."
                  className={`w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs outline-none transition-all ${theme.focusRing} focus:ring-1 focus:bg-white`}
                />
              </div>

              <select 
                value={selectedPlanFilter} 
                onChange={(e) => setSelectedPlanFilter(e.target.value)}
                className="bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs outline-none bg-white cursor-pointer"
              >
                <option value="Tous">Tous les forfaits</option>
                <option value="basique">Basique (Publicité)</option>
                <option value="standard">Standard</option>
                <option value="pro">Professionnel</option>
              </select>
            </div>

            {/* CARTES DOSSIERS VENDEURS EN ATTENTE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVendors.map((vendor) => (
                <div key={vendor.id_user} className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
                  
                  {/* Corps de la Fiche Dossier */}
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] bg-amber-50 border border-amber-200 text-amber-800 font-extrabold px-2.5 py-0.5 rounded-md font-mono uppercase">
                          En attente d'approbation
                        </span>
                        <h3 className="text-base font-bold text-gray-900 mt-2">{vendor.nom_vendeur}</h3>
                        <p className="text-xs text-gray-400 font-semibold">{vendor.raison_sociale}</p>
                      </div>
                      
                      <div className="text-right">
                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${
                          vendor.code_plan === 'pro' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          Plan {vendor.code_plan}
                        </span>
                        <p className="text-[10px] text-gray-400 font-mono mt-2">Inscrit le {vendor.date}</p>
                      </div>
                    </div>

                    <div className="border-t border-dashed border-gray-100 pt-4 space-y-2 text-xs font-semibold text-gray-600">
                      <div className="flex items-center gap-2"><Mail size={14} className="text-gray-400" /> <span>{vendor.email}</span></div>
                      <div className="flex items-center gap-2"><Phone size={14} className="text-gray-400" /> <span className="font-mono">{vendor.telephone}</span></div>
                      <div className="flex items-center gap-2"><MapPin size={14} className="text-gray-400" /> <span>{vendor.adresse}</span></div>
                    </div>
                  </div>

                  {/* Boutons de validation finale */}
                  <div className="bg-gray-50 border-t border-gray-100 px-6 py-3 flex gap-2 justify-end">
                    <button 
                      onClick={() => handleRejectVendor(vendor.id_user, vendor.nom_vendeur)}
                      className="border border-gray-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 text-gray-600 text-xs font-bold px-4 py-2 rounded-xl transition-all"
                    >
                      Rejeter
                    </button>
                    <button 
                      onClick={() => handleApproveVendor(vendor.id_user, vendor.nom_vendeur)}
                      className={`text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-all ${theme.primary} ${theme.hover}`}
                    >
                      Approuver & Activer
                    </button>
                  </div>

                </div>
              ))}
              
              {filteredVendors.length === 0 && (
                <div className="col-span-full bg-white border border-dashed rounded-2xl p-12 text-center text-xs text-gray-400 font-bold">
                  Aucun dossier d'inscription en attente.
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}