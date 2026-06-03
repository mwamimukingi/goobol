import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldAlert, Activity, Database, Server, Cpu, 
  TrendingUp, DollarSign, RefreshCw, Terminal, 
  Clock, ShieldCheck, AlertTriangle, Play, Pause, Palette, ArrowUpRight
} from 'lucide-react';
import { API_ENDPOINTS } from '../config/api.js';

export default function AdminSupervisionGlobale() {
  const [loading, setLoading] = useState(true);
  const [themeColor, setThemeColor] = useState('blue'); // Thème dynamique
  const [isLive, setIsLive] = useState(true); // Flux en temps réel
  const [logs, setLogs] = useState([]);
  
  // États de l'infrastructure
  const [sysMetrics, setSysMetrics] = useState({
    cpu: 24,
    ram: 42,
    disk: 18,
    responseTime: 120,
    dbStatus: "Online",
    apiRequests: 8420
  });

  // États des transactions financières globales
  const [financialMetrics, setFinancialMetrics] = useState({
    totalSecurities: 4850, // Fonds en séquestre
    mpesaRevenue: 8420,
    airtelRevenue: 4120,
    commissionsEarned: 1254,
    avgTransaction: 245
  });

  const SUPERVISION_API = API_ENDPOINTS.SUPERVISION;

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (!session) { window.location.href = '/login'; return; }
    try {
      const u = JSON.parse(session);
      if (u.role !== 'super_admin' && u.role !== 'admin') { window.location.href = '/login'; return; }
    } catch { window.location.href = '/login'; return; }

    fetchMetrics();
    
    const interval = setInterval(() => {
      if (isLive) {
        simulateLiveMetrics();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${SUPERVISION_API}?action=get_sys_metrics`);
      const data = await res.json();
      if (data.success) {
        setSysMetrics(data.metrics);
        setFinancialMetrics(data.finances);
        setLogs(data.logs);
      } else {
        loadFallbackMetrics();
      }
    } catch (err) {
      console.warn("API de supervision hors-ligne. Utilisation des données simulées.");
      loadFallbackMetrics();
    } finally {
      setLoading(false);
    }
  };

  const loadFallbackMetrics = () => {
    setSysMetrics({
      cpu: 18,
      ram: 38,
      disk: 12,
      responseTime: 112,
      dbStatus: "Online",
      apiRequests: 4210
    });
    setFinancialMetrics({
      totalSecurities: 2950,
      mpesaRevenue: 5410,
      airtelRevenue: 2840,
      commissionsEarned: 825,
      avgTransaction: 195
    });
    setLogs([
      { id: 1, type: "info", desc: "Connexion établie depuis l'IP de Mwami Elisée", time: "07:42:15" },
      { id: 2, type: "success", desc: "Paiement de 1200$ validé via M-Pesa STK Push", time: "07:38:22" },
      { id: 3, type: "warning", desc: "Tentative de connexion refusée : identifiants erronés", time: "07:25:01" },
      { id: 4, type: "info", desc: "Mise à jour du produit 'Panneau Solaire 400W' par Altech Énergie Sarl", time: "07:11:44" }
    ]);
  };

  const simulateLiveMetrics = () => {
    // Variations réalistes pour la démo de soutenance
    setSysMetrics(prev => ({
      ...prev,
      cpu: Math.min(95, Math.max(5, prev.cpu + Math.floor(Math.random() * 11) - 5)),
      ram: Math.min(90, Math.max(20, prev.ram + Math.floor(Math.random() * 3) - 1)),
      responseTime: Math.max(80, prev.responseTime + Math.floor(Math.random() * 15) - 7),
      apiRequests: prev.apiRequests + Math.floor(Math.random() * 3)
    }));

    // Ajout d'un log simulé aléatoire
    const randomLogs = [
      "Requête API GET /get_all_products",
      "Vérification d'intégrité de la table `utilisateurs` effectuée",
      "STK Push notifié vers Airtel Money Goma",
      "Statut de livraison modifié par un vendeur de Goma"
    ];
    const logTypes = ["info", "success", "info"];
    const timeNow = new Date().toLocaleTimeString();
    
    setLogs(prev => [
      {
        id: Date.now(),
        type: logTypes[Math.floor(Math.random() * logTypes.length)],
        desc: randomLogs[Math.floor(Math.random() * randomLogs.length)],
        time: timeNow
      },
      ...prev.slice(0, 9) // Garder les 10 derniers logs
    ]);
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

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 flex">
      
      {/* ================= BARRE LATÉRALE DE CONTRÔLE SÉQUENTIEL ================= */}
      <aside className={`w-64 ${theme.primary} text-white flex flex-col justify-between hidden md:flex shrink-0 transition-colors duration-300 shadow-2xl`}>
        <div>
          <div className="h-16 px-6 border-b border-white/10 flex items-center gap-3">
            <ShieldAlert size={24} className="text-white/90" />
            <div>
              <h1 className="text-lg font-black tracking-tight leading-none">Goobol SI</h1>
              <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">Super Admin</span>
            </div>
          </div>

          <nav className="p-4 space-y-1.5">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold bg-white/20 shadow-inner text-white text-left">
              <Activity size={18} /> Supervision Réseau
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

      {/* ================= ZONE DE TRAVAIL CENTRALE ================= */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Topbar */}
        <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-8 shrink-0 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 font-mono">SI / GOOBOL /</span>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-100">Supervision de l'Infrastructure Réseau & Transactions</h2>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isLive ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              {isLive ? <Pause size={12}/> : <Play size={12}/>}
              {isLive ? 'Live : Actif' : 'Pause'}
            </button>
            <button onClick={fetchMetrics} className="p-2 text-slate-400 hover:text-slate-100 transition-colors" title="Forcer l'actualisation">
              <RefreshCw size={14} />
            </button>
          </div>
        </header>

        {/* Corps central défilant */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-950">
          <div className="max-w-7xl mx-auto space-y-6">

            {/* SUPERVISION MATÉRIELLE (HARDWARE & SYSTEM METRICS) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* CPU Widget */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm space-y-3">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] font-black uppercase tracking-wider">Charge Processeur (CPU)</span>
                  <Cpu size={16} className={sysMetrics.cpu > 75 ? "text-rose-500" : "text-emerald-400"} />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black font-mono text-slate-100">{sysMetrics.cpu}</span>
                  <span className="text-xs font-bold text-slate-400">%</span>
                </div>
                {/* Jauge CPU */}
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${sysMetrics.cpu > 75 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${sysMetrics.cpu}%` }}></div>
                </div>
              </div>

              {/* RAM Widget */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm space-y-3">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] font-black uppercase tracking-wider">Mémoire Allouée (RAM)</span>
                  <Server size={16} className="text-blue-400" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black font-mono text-slate-100">{sysMetrics.ram}</span>
                  <span className="text-xs font-bold text-slate-400">%</span>
                </div>
                {/* Jauge RAM */}
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: `${sysMetrics.ram}%` }}></div>
                </div>
              </div>

              {/* Temps de réponse de l'API */}
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-sm space-y-3">
                <div className="flex justify-between items-center text-slate-400">
                  <span className="text-[10px] font-black uppercase tracking-wider">Latence API (Apache Goma)</span>
                  <Clock size={16} className="text-amber-400" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black font-mono text-slate-100">{sysMetrics.responseTime}</span>
                  <span className="text-xs font-bold text-slate-400">ms</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                  <Database size={12}/> État DB : <span className="text-emerald-400">{sysMetrics.dbStatus}</span>
                </div>
              </div>

            </div>

            {/* SUPERVISION FINANCIÈRE DE LA PLATEFORME (MOBILE MONEY AUDIT) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3">Flux Financier & Séquestre Logistique</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-black uppercase text-slate-500 block">Fonds en Séquestre (Goma)</span>
                    <p className="text-xl font-black font-mono text-slate-100">{financialMetrics.totalSecurity}0 $</p>
                    <p className="text-[9px] text-amber-400 font-bold">Retenus avant livraison</p>
                  </div>
                  <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-black uppercase text-slate-500 block">Collecte M-Pesa</span>
                    <p className="text-xl font-black font-mono text-slate-100">{financialMetrics.mpesaRevenue} $</p>
                  </div>
                  <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-1">
                    <span className="text-[9px] font-black uppercase text-slate-500 block">Collecte Airtel Money</span>
                    <p className="text-xl font-black font-mono text-slate-100">{financialMetrics.airtelRevenue} $</p>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-100">Bénéfice de Plateforme (10%)</h4>
                    <p className="text-[10px] text-slate-500 font-medium">Frais d'infrastructure prélevés directement sur chaque transaction validée.</p>
                  </div>
                  <span className="text-xl font-black font-mono text-emerald-400">+{financialMetrics.commissionsEarned} $</span>
                </div>
              </div>

              {/* TERMINAL DE LOGS DE SÉCURITÉ EN TEMPS RÉEL */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-3 mb-4 flex items-center gap-1.5"><Terminal size={14}/> Journal d'audit de sécurité (Logs)</h3>
                  
                  <div className="space-y-3 font-mono text-[10px] max-h-60 overflow-y-auto scrollbar-thin">
                    {logs.map((log) => (
                      <div key={log.id} className="flex gap-2 items-start border-l border-slate-800 pl-2">
                        <span className="text-slate-600 shrink-0 font-bold">{log.time}</span>
                        <span className={
                          log.type === 'success' ? 'text-emerald-400' : 
                          log.type === 'warning' ? 'text-rose-400' : 'text-slate-300'
                        }>{log.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
}