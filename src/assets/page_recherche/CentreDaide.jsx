import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Truck, CreditCard, ShieldCheck, 
  MessageSquare, Send, Bot, Mail, Loader2, X,
  Sparkles, AlertTriangle, Lightbulb, ChevronRight
} from 'lucide-react';

const apiKey = "AIzaSyBlbNan6y0xyzY2ZlQwd_naYwRCDoH8LwM"; 

// Contexte métier Goobol enrichi pour l'IA
const GOOBOL_CONTEXT = `
Tu es l'Expert Support de Goobol.cd, la plateforme e-commerce leader à Goma, RDC.
INFOS CLÉS :
- Ville : Goma uniquement (tous les quartiers : Himbi, Katindo, Ndosho, Centre-ville, etc.).
- Livraison : Express (24h) ou Standard (48h).
- Paiements : M-Pesa et Airtel Money exclusivement.
- Système de Séquestre : L'argent du client est gardé par Goobol jusqu'à ce que le client scanne le QR code du livreur après vérification du produit.
- Sécurité : Protection contre les fraudes car le vendeur n'est payé qu'après satisfaction.

INSTRUCTIONS :
- Sois très poli et utilise un ton rassurant.
- Si l'utilisateur a un problème, propose une étape de diagnostic.
- Ne réponds pas aux questions hors sujet (politique, généralités non liées au commerce).
`;

export default function CentreDAide() {
  const [activeTab, setActiveTab] = useState('aide');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [diagnosticIssue, setDiagnosticIssue] = useState('');
  const [diagnosticResult, setDiagnosticResult] = useState('');

  // --- FONCTION RECHERCHE IA ---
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
          systemInstruction: { parts: [{ text: GOOBOL_CONTEXT }] }
        })
      });
      const data = await response.json();
      setAiResponse(data.candidates?.[0]?.content?.parts?.[0]?.text || "Je n'ai pas pu générer de réponse.");
    } catch (error) {
      setAiResponse("Une erreur est survenue. Veuillez vérifier votre connexion.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- FONCTION DIAGNOSTIC IA (FEATURE ✨) ---
  const runDiagnostic = async () => {
    if (!diagnosticIssue.trim()) return;
    setIsLoading(true);
    setDiagnosticResult('');

    const prompt = `L'utilisateur rencontre ce problème sur Goobol.cd : "${diagnosticIssue}". 
    Analyse la situation et donne 3 étapes concrètes de résolution basées sur le fonctionnement de Goobol à Goma. 
    Formatte la réponse avec des puces.`;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: GOOBOL_CONTEXT }] }
        })
      });
      const data = await response.json();
      setDiagnosticResult(data.candidates?.[0]?.content?.parts?.[0]?.text || "Impossible d'analyser le problème.");
    } catch (error) {
      setDiagnosticResult("Échec du diagnostic.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Navigation */}
      <nav className="border-b px-6 py-4 flex justify-between items-center bg-white sticky top-0 z-30 shadow-sm">
        <div className="text-2xl font-black text-blue-900 tracking-tighter flex items-center gap-1">
          GOOBOL<span className="text-orange-500">.CD</span>
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse ml-2"></div>
        </div>
        <div className="flex gap-6 font-bold text-xs uppercase tracking-widest">
          <button 
            onClick={() => setActiveTab('aide')}
            className={activeTab === 'aide' ? "text-orange-500 border-b-2 border-orange-500 pb-1" : "text-slate-400 hover:text-slate-600 transition-colors"}
          >
            Aide & IA
          </button>
          <button 
            onClick={() => setActiveTab('contact')}
            className={activeTab === 'contact' ? "text-orange-500 border-b-2 border-orange-500 pb-1" : "text-slate-400 hover:text-slate-600 transition-colors"}
          >
            Contact
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {activeTab === 'aide' ? (
          <div className="space-y-12">
            
            {/* Hero & Search ✨ */}
            <div className="text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
              <div className="space-y-2">
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">Support Intelligent</h1>
                <p className="text-slate-500 text-lg">Posez vos questions à notre IA entraînée pour Goobol Goma.</p>
              </div>

              <form 
                onSubmit={(e) => { e.preventDefault(); handleAISearch(); }} 
                className="relative max-w-3xl mx-auto group shadow-2xl rounded-3xl"
              >
                <div className="absolute inset-y-0 left-6 flex items-center text-slate-400">
                  <Sparkles size={20} className="group-focus-within:text-orange-500 transition-colors" />
                </div>
                <input 
                  type="text"
                  placeholder="Ex: Comment fonctionne le paiement sécurisé par M-Pesa ?"
                  className="w-full p-6 pl-14 pr-32 bg-white border-2 border-transparent rounded-3xl focus:border-orange-400 outline-none transition-all text-lg shadow-inner"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-orange-500 text-white px-6 py-3 rounded-2xl font-bold hover:bg-orange-600 transition-all flex items-center gap-2"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : "✨ Demander"}
                </button>
              </form>

              {aiResponse && (
                <div className="max-w-3xl mx-auto mt-8 text-left bg-white p-8 rounded-[2rem] shadow-xl border-t-4 border-orange-500 animate-in zoom-in-95 duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-blue-900 font-black uppercase text-xs tracking-widest">
                      <Bot size={20} className="text-orange-500" />
                      Assistant Goobol ✨
                    </div>
                    <button onClick={() => setAiResponse('')} className="text-slate-300 hover:text-slate-500"><X size={18}/></button>
                  </div>
                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{aiResponse}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Est-ce utile ?</span>
                    <button className="text-xs font-bold text-orange-500 hover:underline">Oui, merci !</button>
                    <button className="text-xs font-bold text-slate-400 hover:underline">Non, j'ai besoin d'un humain</button>
                  </div>
                </div>
              )}

              {/* Suggestions dynamiques */}
              <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
                {["Sécurité du paiement", "Zones de livraison à Goma", "Scanner le QR Code", "Devenir vendeur"].map((suggestion) => (
                  <button 
                    key={suggestion}
                    onClick={() => { setSearchQuery(suggestion); handleAISearch(suggestion); }}
                    className="px-4 py-2 bg-slate-200/50 hover:bg-orange-100 hover:text-orange-700 rounded-full text-xs font-bold text-slate-600 transition-all border border-transparent hover:border-orange-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Diagnostic Rapide ✨ */}
            <section className="bg-blue-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <AlertTriangle size={120} />
              </div>
              <div className="relative z-10 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-black flex items-center gap-3">
                    ✨ Auto-Diagnostic Goobol
                  </h2>
                  <p className="text-blue-200 max-w-xl">
                    Un problème avec une commande ? Décrivez-le brièvement et notre IA analysera les solutions possibles instantanément.
                  </p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text"
                    placeholder="Décrivez votre problème (ex: Mon livreur est en retard à Himbi...)"
                    className="flex-1 p-5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 outline-none focus:bg-white/20 transition-all"
                    value={diagnosticIssue}
                    onChange={(e) => setDiagnosticIssue(e.target.value)}
                  />
                  <button 
                    onClick={runDiagnostic}
                    disabled={isLoading || !diagnosticIssue}
                    className="bg-white text-blue-900 px-8 py-5 rounded-2xl font-black hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50"
                  >
                    {isLoading ? <Loader2 className="animate-spin" /> : "Lancer l'analyse ✨"}
                  </button>
                </div>

                {diagnosticResult && (
                  <div className="bg-white/5 border border-white/10 p-6 rounded-2xl animate-in slide-in-from-bottom-4">
                    <h4 className="text-orange-400 font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-widest">
                      <Lightbulb size={16} /> Solution suggérée :
                    </h4>
                    <div className="text-blue-50 text-sm leading-relaxed whitespace-pre-wrap italic">
                      {diagnosticResult}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Cartes d'aide classiques améliorées */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group p-8 border border-slate-100 rounded-[2.5rem] hover:shadow-2xl transition-all bg-white cursor-pointer relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 text-slate-50 group-hover:text-orange-50 transition-colors">
                  <Truck size={100} />
                </div>
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:rotate-12 transition-transform">
                  <Truck size={32} />
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900">Livraison Goma</h3>
                <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                  Nos livreurs connaissent Goma par cœur. De Keshero à Majengo, recevez vos articles en un clin d'œil.
                </p>
              </div>

              <div className="group p-8 border border-slate-100 rounded-[2.5rem] hover:shadow-2xl transition-all bg-white cursor-pointer relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 text-slate-50 group-hover:text-blue-50 transition-colors">
                  <CreditCard size={100} />
                </div>
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:rotate-12 transition-transform">
                  <CreditCard size={32} />
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900">Séquestre Mobile</h3>
                <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                  Payez par M-Pesa. Nous gardons l'argent jusqu'à ce que vous confirmiez que l'article est parfait.
                </p>
              </div>

              <div className="group p-8 border border-slate-100 rounded-[2.5rem] hover:shadow-2xl transition-all bg-white cursor-pointer relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 text-slate-50 group-hover:text-green-50 transition-colors">
                  <ShieldCheck size={100} />
                </div>
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-6 group-hover:rotate-12 transition-transform">
                  <ShieldCheck size={32} />
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900">Confiance Totale</h3>
                <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                  Pas de mauvaises surprises. La technologie QR Code assure que chaque transaction est validée par vous.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* Section Contact */
          <div className="max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100">
              <div className="text-center mb-10 space-y-2">
                <h2 className="text-4xl font-black text-slate-900">Parlons-en.</h2>
                <p className="text-slate-400">Si l'IA n'a pas pu vous aider, notre équipe humaine à Goma prend le relais.</p>
              </div>
              
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Identité</label>
                    <input type="text" className="w-full p-5 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-orange-400 outline-none transition-all" placeholder="Votre nom" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Numéro Mobile</label>
                    <input type="tel" className="w-full p-5 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-orange-400 outline-none transition-all" placeholder="+243..." />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Détails de la demande</label>
                  <textarea rows="5" className="w-full p-5 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-orange-400 outline-none transition-all resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                </div>
                <button className="group w-full bg-blue-900 text-white py-6 rounded-2xl font-black text-xl hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-100">
                  <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Envoyer au support
                </button>
              </form>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 text-center">
              <div className="p-6 bg-slate-100 rounded-3xl">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">WhatsApp</p>
                <p className="font-bold text-blue-900">+243 81 234 5678</p>
              </div>
              <div className="p-6 bg-slate-100 rounded-3xl">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email</p>
                <p className="font-bold text-blue-900">contact@goobol.cd</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 py-20 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-3xl font-black tracking-tighter">
            GOOBOL<span className="text-orange-500">.CD</span>
          </div>
          <div className="flex gap-10 text-sm font-bold text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <p className="text-slate-500 text-xs">© 2026 Goobol.cd - Fier d'être à Goma.</p>
        </div>
      </footer>
    </div>
  );
}