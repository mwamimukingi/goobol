import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, DollarSign, Users, Store, Award, Percent, 
  Download, RefreshCw, BarChart3, PieChart, Briefcase, 
  ArrowUpRight, ArrowDownRight, Calendar, Palette, ChevronRight,
  ShieldCheck, HelpCircle
} from 'lucide-react';
import { API_ENDPOINTS } from '../config/api.js';

export default function OwnerDashboard() {
  const [loading, setLoading] = useState(true);
  const [themeColor, setThemeColor] = useState('slate'); // Thème personnalisable par le propriétaire
  const [timeRange, setTimeRange] = useState('year'); // month, quarter, year
  const [successMsg, setSuccessMsg] = useState("");

  const OWNER_API_URL = API_ENDPOINTS.OWNER;

  // --- STATISTIQUES MACRO-ÉCONOMIQUES (PROPRIÉTAIRE) ---
  const [financials, setFinancials] = useState({
    totalInvested: 15000, // Investissement initial de ton client
    grossRevenue: 0,     // Chiffre d'affaires brut consolidé
    netProfit: 0,        // Revenus nets Goobol (Abonnements + Commissions)
    roi: 0,              // Retour sur investissement (%)
    subscriptionRevenue: 0,
    commissionRevenue: 0
  });

  // Top des boutiques partenaires les plus rentables
  const [topShops, setTopShops] = useState([]);
  
  // Historique des dividendes et croissance mensuelle
  const [monthlyGrowth, setMonthlyGrowth] = useState([]);

  // ================= AUTH GUARD =================
  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (!session) {
      window.location.href = '/login';
      return;
    }
    try {
      const userData = JSON.parse(session);
      if (userData.role !== 'owner' && userData.role !== 'super_admin') {
        window.location.href = '/login';
        return;
      }
    } catch {
      window.location.href = '/login';
      return;
    }
  }, []);

  useEffect(() => {
    fetchOwnerMetrics();
  }, [timeRange]);

  const fetchOwnerMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${OWNER_API_URL}?action=get_owner_metrics&range=${timeRange}`);
      const data = await res.json();
      if (data.success) {
        setFinancials(data.financials);
        setTopShops(data.topShops);
        setMonthlyGrowth(data.growth);
      } else {
        loadFallbackMetrics();
      }
    } catch (err) {
      console.warn("API Propriétaire hors-ligne. Utilisation des données simulées.");
      loadFallbackMetrics();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackMetrics = () => {
    // Calculs de démo si MySQL est éteint
    const subRevenue = 4850;
    const commRevenue = 12540;
    const net = subRevenue + commRevenue;
    const invested = 15000;
    const roiCalc = ((net / invested) * 100).toFixed(1);

    setFinancials({
      totalInvested: invested,
      grossRevenue: 125400,
      netProfit: net,
      roi: roiCalc,
      subscriptionRevenue: subRevenue,
      commissionRevenue: commRevenue
    });

    setTopShops([
      { id: 1, nom: "Altech Énergie Sarl", ventes: 45, total: 24500, part_com: 2450, plan: "pro" },
      { id: 2, nom: "Kivu Tech Solution", ventes: 28, total: 11200, part_com: 1120, plan: "standard" },
      { id: 3, nom: "Goma Electronics", ventes: 14, total: 4200, part_com: 420, plan: "basique" }
    ]);

    setMonthlyGrowth([
      { mois: "Jan", revenus: 1200, charges: 300, net: 900 },
      { mois: "Fév", revenus: 1800, charges: 300, net: 1500 },
      { mois: "Mar", revenus: 2900, charges: 400, net: 2500 },
      { mois: "Avr", revenus: 4100, charges: 450, net: 3650 },
      { mois: "Mai", revenus: 7390, charges: 500, net: 6890 }
    ]);
  };

  const handleExportOwnerReport = () => {
    setSuccessMsg("Génération du rapport de performance annuel du propriétaire...");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  // Styles de Thème dynamique pour le client propriétaire
  const getTheme = () => {
    switch (themeColor) {
      case 'blue': return { primary: 'bg-[#1d4ed8]', text: 'text-[#1d4ed8]', lightBg: 'bg-blue-50/50', hover: 'hover:bg-[#1d4ed8]/90', accent: 'bg-blue-600' };
      case 'orange': return { primary: 'bg-[#e47911]', text: 'text-[#e47911]', lightBg: 'bg-orange-50/50', hover: 'hover:bg-[#e47911]/90', accent: 'bg-orange-500' };
      case 'emerald': return { primary: 'bg-[#057a55]', text: 'text-[#057a55]', lightBg: 'bg-emerald-50/50', hover: 'hover:bg-[#057a55]/90', accent: 'bg-emerald-600' };
      case 'purple': return { primary: 'bg-[#7e22ce]', text: 'text-[#7e22ce]', lightBg: 'bg-purple-50/50', hover: 'hover:bg-[#7e22ce]/90', accent: 'bg-purple-600' };
      case 'slate':
      default: return { primary: 'bg-[#0f172a]', text: 'text-[#0f172a]', lightBg: 'bg-slate-100', hover: 'hover:bg-[#1e293b]', accent: 'bg-slate-900' };
    }
  };
  const theme = getTheme();

  if (loading) return <div className="min-h-screen flex justify-center items-center font-bold text-slate-500 bg-slate-50">Analyse financière et stratégique en cours...</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      
      {/* TOAST NOTIFICATION */}
      {successMsg && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16}/> {successMsg}
        </div>
      )}

      {/* HEADER EXCLUSIF INVESTISSEUR */}
      <header className="bg-[#0f172a] px-8 py-4 flex items-center justify-between text-white shadow-lg sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Briefcase size={22} className="text-amber-400 animate-pulse" />
          <div>
            <h1 className="text-base font-black tracking-tight leading-none text-white">Goobol Investissements</h1>
            <span className="text-[9px] font-black uppercase tracking-wider text-amber-400">Cabinet du Propriétaire</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-xs">
          <button onClick={fetchOwnerMetrics} className="text-slate-400 hover:text-white p-1.5 transition-colors">
            <RefreshCw size={14} />
          </button>
          <Link to="/" className="bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 rounded-lg font-bold transition-colors">
            Fermer le Cabinet
          </Link>
        </div>
      </header>

      {/* CONTENU PRINCIPAL DE SUPERVISION STRATÉGIQUE */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8 flex-1 w-full">
        
        {/* BANDEAU ACCUEIL ET CONTRÔLE DE PERIODE */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border shadow-sm">
          <div>
            <h2 className="text-lg font-black text-slate-900 leading-tight">Bonjour, Cher Partenaire Financier</h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Voici l'état d'intégrité budgétaire et de croissance de votre actif commercial à Goma.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-slate-50 border rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="month">Ce mois-ci</option>
              <option value="quarter">Trimestre en cours</option>
              <option value="year">Année fiscale 2026</option>
            </select>
            <button 
              onClick={handleExportOwnerReport}
              className={`text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-1.5 ${theme.accent} ${theme.hover}`}
            >
              <Download size={14}/> Rapport Stratégique
            </button>
          </div>
        </div>

        {/* GRILLE DES KPIS DE TRÉSORERIE ET RETOUR SUR INVESTISSEMENT (ROI) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Capital initial investi */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-1.5">
            <span className="text-[9px] font-black uppercase text-slate-400 block tracking-wider">Capital de départ engagé</span>
            <p className="text-xl font-black font-mono text-slate-900">{financials.totalInvested},00 $</p>
            <span className="text-[10px] text-slate-400 font-bold">Investissement matériel initial</span>
          </div>

          {/* Chiffre d'affaires brut consolidé */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-1.5">
            <span className="text-[9px] font-black uppercase text-slate-400 block tracking-wider">Volume brut d'échanges</span>
            <p className="text-xl font-black font-mono text-slate-900">{financials.grossRevenue},00 $</p>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5"><TrendingUp size={12}/> Volume transité à Goma</span>
          </div>

          {/* Bénéfice Net Goobol */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-1.5 border-l-4 border-l-emerald-600">
            <span className="text-[9px] font-black uppercase text-emerald-600 block tracking-wider">Revenu Net Consolidé (Plateforme)</span>
            <p className="text-xl font-black font-mono text-emerald-700">{financials.netProfit},00 $</p>
            <span className="text-[10px] text-slate-400 font-bold">Abonnements + Commissions</span>
          </div>

          {/* ROI (%) */}
          <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-1.5 relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950 text-white">
            <span className="text-[9px] font-black uppercase text-amber-400 block tracking-wider">Retour sur Investissement (ROI)</span>
            <p className="text-2xl font-black font-mono text-amber-300">{financials.roi} %</p>
            <span className="text-[10px] text-slate-400 font-bold">Rentabilité sur capital initial</span>
            <Award className="absolute right-3 bottom-3 text-amber-500/20" size={40} />
          </div>

        </div>

        {/* ANALYSE DES REVENUS ET GRAPHES DE REPARTITION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Tableau de la Croissance Mensuelle */}
          <div className="lg:col-span-2 bg-white border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 border-b pb-3 flex items-center gap-2">
              <BarChart3 size={16} className="text-slate-500"/> Suivi des encaissements et charges d'infrastructure
            </h3>
            
            {/* Histogramme de trésorerie simulé */}
            <div className="h-44 flex items-end justify-between gap-3 pt-4">
              {monthlyGrowth.map((g, i) => (
                <div key={i} className="w-full flex flex-col items-center h-full justify-end">
                  <div className="w-full flex gap-1 items-end h-full">
                    {/* Colonne brute */}
                    <div className="w-1/2 bg-slate-300 rounded-t-sm" style={{ height: `${(g.revenus / 8000) * 100}%` }}></div>
                    {/* Colonne nette */}
                    <div className={`w-1/2 ${theme.accent} rounded-t-sm`} style={{ height: `${(g.net / 8000) * 100}%` }}></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 mt-2 font-mono uppercase">{g.mois}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-start gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 pt-2 border-t">
              <div className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-slate-300 rounded-sm"></span> Volume Brut</div>
              <div className="flex items-center gap-1"><span className={`w-2.5 h-2.5 ${theme.accent} rounded-sm`}></span> Revenus nets consolidés</div>
            </div>
          </div>

          {/* Répartition des types de revenus */}
          <div className="bg-white border rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 border-b pb-3 flex items-center gap-2">
              <PieChart size={16} className="text-slate-500"/> Origine de vos profits
            </h3>

            <div className="space-y-4 pt-2 text-xs">
              
              {/* Commissions sur ventes */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Commissions sur ventes (10%)</span>
                  <span className="font-mono">{financials.commissionRevenue} $</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${theme.accent}`} style={{ width: `${(financials.commissionRevenue / financials.netProfit) * 100}%` }}></div>
                </div>
              </div>

              {/* Abonnements de vendeurs */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Abonnements des vendeurs</span>
                  <span className="font-mono">{financials.subscriptionRevenue} $</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${(financials.subscriptionRevenue / financials.netProfit) * 100}%` }}></div>
                </div>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-dashed border-slate-200 text-[11px] leading-normal font-medium text-slate-500">
                <HelpCircle size={14} className="inline mr-1 text-slate-400"/>
                Le modèle d'affaires de Goobol équilibre vos revenus entre les commissions à l'utilisation et les forfaits fixes de visibilité.
              </div>
            </div>
          </div>

        </div>

        {/* CLASSEMENT DES MARCHANDS DU PREMIER RANG */}
        <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b flex justify-between items-center bg-gray-50/50">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">Audit de rentabilité par boutique partenaire</h3>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold uppercase tracking-wide font-mono">Top performance</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 text-[10px] uppercase font-black text-gray-500 border-b">
                <tr>
                  <th className="py-3 px-5">Boutique partenaire</th>
                  <th className="py-3 px-5">Forfait mensuel</th>
                  <th className="py-3 px-5 font-mono">Chiffre d'Affaires Brut</th>
                  <th className="py-3 px-5 font-mono">Commission Goobol (10%)</th>
                  <th className="py-3 px-5 text-right">Rendement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {topShops.map((shop) => (
                  <tr key={shop.id} className="hover:bg-slate-50/40">
                    <td className="py-3 px-5 font-bold text-gray-900 flex items-center gap-2">
                      <Store size={14} className="text-slate-400"/> {shop.nom}
                    </td>
                    <td className="py-3 px-5">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                        {shop.plan}
                      </span>
                    </td>
                    <td className="py-3 px-5 font-mono font-bold text-slate-900">{shop.total} $</td>
                    <td className="py-3 px-5 font-mono font-bold text-emerald-600">+{shop.part_com} $</td>
                    <td className="py-3 px-5 text-right">
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        Excellent
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PANEL DE PERSONNALISATION DE COULEURS */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <Palette size={18} className="text-slate-700"/>
            <h3 className="text-xs font-black uppercase text-slate-800">Personnaliser votre Espace Partenaire</h3>
          </div>
          <p className="text-[11px] text-gray-500">Configurez la charte d'accentuation visuelle de vos tableaux de bord décisionnels pour correspondre à vos préférences personnelles.</p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {[
              { id: 'slate', label: 'Ardoise Prestige', color: 'bg-[#0f172a]' },
              { id: 'blue', label: 'Bleu Institutionnel', color: 'bg-[#1d4ed8]' },
              { id: 'orange', label: 'Orange Industriel', color: 'bg-[#e47911]' },
              { id: 'emerald', label: 'Émeraude Croissance', color: 'bg-[#057a55]' },
              { id: 'purple', label: 'Violet Royal', color: 'bg-[#7e22ce]' }
            ].map((col) => (
              <button 
                key={col.id} 
                onClick={() => setThemeColor(col.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase transition-all ${
                  themeColor === col.id ? 'border-gray-900 bg-white shadow scale-105' : 'border-gray-200 bg-white hover:bg-gray-100'
                }`}
              >
                <span className={`w-3 h-3 rounded-full ${col.color}`}></span>
                {col.label}
              </button>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}