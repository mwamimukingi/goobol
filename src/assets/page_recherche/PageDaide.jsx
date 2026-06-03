import React, { useState, useEffect } from 'react';
import { 
  Search, Truck, CreditCard, ShieldCheck, 
  MessageSquare, Send, Bot, Mail, Loader2, X,
  Sparkles, AlertTriangle, Lightbulb, ChevronRight,
  Info, MapPin, Store, RefreshCcw, HelpCircle, UserCheck,
  ShieldAlert, Landmark, Smartphone, ArrowRight,
  BookOpen, Users, Briefcase, FileText, CheckCircle2, ChevronDown,
  Menu, Phone, ShoppingBag
} from 'lucide-react';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";

// --- BASE DE CONNAISSANCES IA ÉTENDUE ---
const GOOBOL_FULL_CONTEXT = `
CONTEXTE COMPLET GOOBOL.CD - GOMA, RDC :
1. SÉQUESTRE (ESCROW) : L'acheteur paie via M-Pesa/Airtel. L'argent est bloqué par Goobol. Le livreur apporte le colis. L'acheteur vérifie. Si OK, l'acheteur scanne le QR code du livreur. L'argent est alors transféré au vendeur.
2. LIVRAISON GOMA : 
   - Express (4h) : 1500 FC (Centre, Himbi, Katindo).
   - Standard (24h) : 3000 FC (Ndosho, Mugunga, Majengo).
   - Périphérie (48h) : 5000 FC (Nyiragongo, Kibati, Sake).
3. RETOURS : Le client a le droit de refuser le colis au moment de la livraison s'il n'est pas conforme. L'argent lui est remboursé sur son Mobile Money sous 24h.
4. VENDEURS : Inscription 10$. Commission de 5% sur chaque vente. Ils doivent avoir un RCCM ou une carte d'électeur pour être 'Vérifiés'.
5. LIVREURS : Pour devenir livreur, il faut une moto, un casque, un smartphone Android et une caution de 50$. Goobol paie les livreurs chaque vendredi.
6. SÉCURITÉ : Tolérance zéro pour la fraude. Les faux comptes sont bannis via IP et signalés.
`;

export default function PageDaide() {
  const [currentView, setCurrentView] = useState('aide'); // 'aide', 'contact', 'vendre', 'livreur'
  const [searchQuery, setSearchQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- MOTEUR DE RECHERCHE IA ---
  const handleAISearch = async (queryText = searchQuery) => {
    const textToSearch = queryText || searchQuery;
    if (!textToSearch.trim()) return;
    
    setIsLoading(true);
    setAiResponse('');
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: textToSearch }] }],
          systemInstruction: { parts: [{ text: GOOBOL_FULL_CONTEXT + " Tu es l'expert du support Goobol. Réponds poliment, avec des puces si nécessaire." }] }
        })
      });
      const data = await response.json();
      setAiResponse(data.candidates?.[0]?.content?.parts?.[0]?.text || "Désolé, je ne trouve pas d'information précise à ce sujet dans ma base de données Goobol.");
    } catch (e) { 
      setAiResponse("Erreur de connexion au serveur IA. Veuillez réessayer."); 
    } finally { 
      setIsLoading(false); 
    }
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setAiResponse('');
    setSearchQuery('');
  };

  // --- VUE : CONTACT ---
  const ContactView = () => (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-slate-900">Contactez le Support Goobol</h1>
        <p className="text-slate-500 text-lg">Notre équipe basée à Goma est là pour vous assister 7j/7.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 text-center space-y-3">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto"><Phone size={24}/></div>
          <h3 className="font-bold">Téléphone</h3>
          <p className="text-sm text-slate-500">+243 97 456 7913</p>
          <p className="text-[10px] text-green-600 font-bold uppercase">Ligne Ouverte</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 text-center space-y-3">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto"><MessageSquare size={24}/></div>
          <h3 className="font-bold">WhatsApp</h3>
          <p className="text-sm text-slate-500">+243 81 000 0000</p>
          <p className="text-[10px] text-green-600 font-bold uppercase">Réponse en ~5 min</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 text-center space-y-3">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto"><MapPin size={24}/></div>
          <h3 className="font-bold">Bureaux</h3>
          <p className="text-sm text-slate-500">Avenue de la Paix, Q. Himbi, Goma</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Lun-Sam: 8h-17h</p>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-slate-100">
        <h2 className="text-2xl font-black mb-8">Envoyer un message</h2>
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Nom complet</label>
              <input type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Ex: Jean Mukendi" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Téléphone (M-Pesa/Airtel)</label>
              <input type="tel" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="+243..." />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Sujet de la demande</label>
            <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none">
              <option>Problème avec une livraison</option>
              <option>Problème de paiement / Séquestre</option>
              <option>Devenir Vendeur / Livreur</option>
              <option>Autre question</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Message détaillé</label>
            <textarea rows="5" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
          </div>
          <button className="w-full py-5 bg-blue-900 text-white rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-3">
            <Send size={20} /> Envoyer la requête
          </button>
        </form>
      </div>
    </div>
  );

  // --- VUE : VENDRE SUR GOOBOL ---
  const VendreView = () => (
    <div className="max-w-5xl mx-auto space-y-16 animate-in fade-in duration-500">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center lg:text-left">
          <span className="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Goobol Business</span>
          <h1 className="text-5xl font-black text-slate-900 leading-tight">Ouvrez votre boutique <br/><span className="text-orange-500">en 5 minutes.</span></h1>
          <p className="text-lg text-slate-600">Touchez des milliers de clients à Goma. Goobol s'occupe de la sécurité des paiements et de la livraison.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 bg-orange-500 text-white rounded-2xl font-black shadow-lg shadow-orange-500/30 hover:scale-105 transition">Créer ma boutique</button>
            <button onClick={() => navigateTo('contact')} className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-black hover:bg-slate-50 transition">Parler à un conseiller</button>
          </div>
        </div>
        <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
           <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/30 blur-[80px] rounded-full"></div>
           <h3 className="text-2xl font-black mb-8 flex items-center gap-3"><ShieldCheck className="text-green-400" size={32}/> Transparence Totale</h3>
           <div className="space-y-6 relative z-10">
             <div className="flex justify-between items-center border-b border-white/10 pb-4">
               <span className="font-medium">Frais d'inscription</span>
               <span className="font-black text-xl">10 $</span>
             </div>
             <div className="flex justify-between items-center border-b border-white/10 pb-4">
               <span className="font-medium">Commission par vente</span>
               <span className="font-black text-xl text-orange-400">5 %</span>
             </div>
             <div className="flex justify-between items-center border-b border-white/10 pb-4">
               <span className="font-medium">Accès Dashboard Pro</span>
               <span className="font-black text-green-400">Gratuit</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="font-medium">Support Dédié</span>
               <span className="font-black text-green-400">7j/7</span>
             </div>
           </div>
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-black text-center mb-12">Comment ça marche ?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: 1, title: "Inscription & KYC", desc: "Remplissez votre profil et soumettez votre pièce d'identité ou RCCM pour vérification." },
            { step: 2, title: "Ajoutez vos produits", desc: "Prenez de belles photos, fixez vos prix. Vous contrôlez tout depuis votre téléphone." },
            { step: 3, title: "Encaissez", desc: "Dès que le client scanne le QR code du livreur, l'argent est viré sur votre M-Pesa." }
          ].map(s => (
            <div key={s.step} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center relative">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 font-black rounded-full flex items-center justify-center mx-auto mb-6 text-xl">{s.step}</div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-orange-200 font-sans pb-20">
      
      {/* HEADER PRO */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('aide')}>
            <div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">G</div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight leading-none text-blue-900">GOOBOL<span className="text-orange-500">.CD</span></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Support Center</span>
            </div>
          </div>
          
          {/* Menu Desktop */}
          <nav className="hidden md:flex gap-2">
            {[
              { id: 'aide', label: 'Centre d\'Aide' },
              { id: 'contact', label: 'Nous Contacter' },
              { id: 'vendre', label: 'Devenir Vendeur' },
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => navigateTo(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${currentView === tab.id ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 hover:bg-blue-100 transition">
              <UserCheck size={18} /> Mon Compte
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-slate-600 bg-slate-100 rounded-full">
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 shadow-xl p-4 flex flex-col gap-2 animate-in slide-in-from-top-2">
            {[
              { id: 'aide', label: 'Centre d\'Aide', icon: <HelpCircle size={18}/> },
              { id: 'contact', label: 'Nous Contacter', icon: <Mail size={18}/> },
              { id: 'vendre', label: 'Devenir Vendeur', icon: <Store size={18}/> },
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => navigateTo(tab.id)}
                className={`flex items-center gap-3 p-4 rounded-xl text-left font-bold ${currentView === tab.id ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ZONE DYNAMIQUE (ROUTAGE) */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {currentView === 'aide' && (
          <div className="space-y-16 animate-in fade-in duration-500">
            
            {/* HERO & IA SEARCH */}
            <section className="text-center space-y-8 max-w-4xl mx-auto pt-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-tight">
                  Bienvenue sur le <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Support Goobol.</span>
                </h1>
                <p className="text-slate-500 text-lg md:text-xl font-medium">
                  Posez votre question à notre IA ou explorez nos guides pour acheter, vendre et livrer à Goma.
                </p>
              </div>

              <div className="relative group shadow-2xl rounded-[2.5rem] bg-white border border-slate-100 p-2">
                <div className="absolute inset-y-0 left-6 flex items-center text-slate-400">
                  <Search size={24} className="group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAISearch()}
                  placeholder="Ex: Que se passe-t-il si le livreur est en retard ?"
                  className="w-full py-5 pl-16 pr-40 bg-transparent outline-none text-lg font-medium text-slate-800 placeholder:text-slate-400"
                />
                <button 
                  onClick={() => handleAISearch()}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-8 py-3.5 rounded-[1.5rem] font-black hover:bg-blue-600 transition-all flex items-center gap-2 disabled:opacity-50 shadow-lg"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : <><Sparkles size={18} /> Demander</>}
                </button>
              </div>

              {/* REPONSE IA */}
              {aiResponse && (
                <div className="text-left bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-[2.5rem] border border-blue-100 shadow-lg animate-in slide-in-from-top-4">
                  <div className="flex items-center justify-between mb-6 border-b border-blue-200/50 pb-4">
                    <div className="flex items-center gap-3 text-sm font-black text-blue-900 uppercase tracking-widest">
                      <div className="p-2 bg-blue-600 text-white rounded-lg"><Bot size={20} /></div>
                      Réponse IA Goobol
                    </div>
                    <button onClick={() => setAiResponse('')} className="bg-white p-2 rounded-full text-slate-400 hover:text-slate-700 shadow-sm"><X size={16}/></button>
                  </div>
                  <div className="prose prose-slate max-w-none text-slate-700 font-medium leading-relaxed whitespace-pre-wrap text-base">
                    {aiResponse}
                  </div>
                </div>
              )}
            </section>

            {/* ORIENTATION RAPIDE */}
            <section>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-black text-slate-800">Votre profil</h2>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
                  <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform"><ShoppingBag size={28}/></div>
                  <h3 className="text-xl font-bold mb-3">Je suis Acheteur</h3>
                  <p className="text-sm text-slate-500 mb-6">Tout savoir sur le paiement sécurisé, le suivi des livreurs et les remboursements.</p>
                  <button className="text-orange-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">Consulter le guide <ArrowRight size={16}/></button>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
                  <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform"><Store size={28}/></div>
                  <h3 className="text-xl font-bold mb-3">Je suis Vendeur</h3>
                  <p className="text-sm text-slate-500 mb-6">Gérer votre boutique, comprendre les commissions et retirer vos gains via M-Pesa.</p>
                  <button onClick={() => navigateTo('vendre')} className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">Espace Vendeur <ArrowRight size={16}/></button>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
                  <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform"><Truck size={28}/></div>
                  <h3 className="text-xl font-bold mb-3">Je suis Livreur</h3>
                  <p className="text-sm text-slate-500 mb-6">Comment s'inscrire, utiliser l'application de géolocalisation et scanner les QR Codes.</p>
                  <button className="text-green-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">Guide Livreur <ArrowRight size={16}/></button>
                </div>
              </div>
            </section>

            {/* LE SÉQUESTRE EXPLIQUÉ */}
            <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/3 space-y-6 text-center lg:text-left">
                  <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto lg:mx-0">
                    <ShieldCheck size={32} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black">Le Séquestre Goobol</h2>
                  <p className="text-slate-400 font-medium leading-relaxed">
                    À Goma, la confiance est primordiale. C'est pourquoi nous avons mis en place le système de séquestre le plus sécurisé de la région.
                  </p>
                </div>
                
                <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm">
                    <h4 className="font-bold text-orange-400 mb-2">1. Paiement Bloqué</h4>
                    <p className="text-sm text-slate-300">Vous payez, mais l'argent reste chez Goobol. Le vendeur prépare la commande en sachant que les fonds sont garantis.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm">
                    <h4 className="font-bold text-orange-400 mb-2">2. Livraison & Vérification</h4>
                    <p className="text-sm text-slate-300">Le livreur arrive. Vous vérifiez le produit. Vous avez le droit de refuser si cela ne correspond pas.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm sm:col-span-2">
                    <h4 className="font-bold text-green-400 mb-2 flex items-center gap-2"><CheckCircle2 size={18}/> 3. Le QR Code final</h4>
                    <p className="text-sm text-slate-300">Si vous êtes satisfait, vous scannez le code du livreur avec votre application. C'est cette action unique qui libère l'argent vers le vendeur. <strong className="text-white">Zéro risque.</strong></p>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ RAPIDE */}
            <section className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-black text-center mb-8">Questions très fréquentes</h2>
              <div className="space-y-4">
                {[
                  { q: "Quels sont les tarifs de livraison à Goma ?", a: "Centre-ville, Himbi, Keshero : 1500 FC (Express 4h). Ndosho, Mugunga : 3000 FC (24h)." },
                  { q: "Comment retirer mes gains si je suis vendeur ?", a: "Allez dans votre Tableau de Bord > Finances. Cliquez sur 'Retirer'. L'argent est transféré sur votre compte M-Pesa ou Airtel Money le jour même." },
                  { q: "Que faire si je n'ai pas de smartphone pour scanner le QR ?", a: "Vous pouvez communiquer le 'Code Secret à 4 chiffres' reçu par SMS au livreur. Il l'entrera dans son application pour valider la livraison." }
                ].map((faq, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                    <button 
                      onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                      className="w-full p-6 text-left flex justify-between items-center font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                    >
                      {faq.q}
                      <ChevronDown className={`transition-transform duration-300 text-slate-400 ${expandedFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {expandedFaq === i && (
                      <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed animate-in slide-in-from-top-2">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <button onClick={() => navigateTo('contact')} className="text-blue-600 font-bold hover:underline">Je n'ai pas trouvé ma réponse</button>
              </div>
            </section>

          </div>
        )}

        {currentView === 'contact' && <ContactView />}
        {currentView === 'vendre' && <VendreView />}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center text-white font-black text-xs">G</div>
            <span className="text-xl font-black text-blue-900 tracking-tight">GOOBOL<span className="text-orange-500">.CD</span></span>
          </div>
          <div className="text-slate-400 text-sm font-medium text-center md:text-left">
            La première infrastructure e-commerce sécurisée de Goma, RDC.
          </div>
          <div className="flex gap-6 text-xs font-black uppercase tracking-widest text-slate-400">
            <button onClick={() => navigateTo('aide')} className="hover:text-blue-600">Aide</button>
            <a href="#" className="hover:text-blue-600">CGU</a>
            <a href="#" className="hover:text-blue-600">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}