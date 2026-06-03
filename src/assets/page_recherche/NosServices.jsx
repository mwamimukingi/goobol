import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Truck, CreditCard, ShieldCheck, 
  MessageSquare, Send, Bot, Mail, Loader2, X,
  Sparkles, AlertTriangle, Lightbulb, ChevronRight
} from 'lucide-react';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";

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

export default function NosServices() {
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






























































































// import React, { useState, useRef, useEffect } from 'react';
// import { 
//   ChevronRight, 
//   AlertCircle, 
//   Info, 
//   MessageSquare, 
//   Phone, 
//   Mail, 
//   Upload, 
//   FileText, 
//   X, 
//   CheckCircle2,
//   Building2,
//   MapPin,
//   Briefcase,
//   ShieldCheck,
//   ChevronLeft,
//   Lock,
//   Globe,
//   ArrowRight
// } from 'lucide-react';

// /**
//  * Goobol.cd - Interface d'Authentification Premium
//  * Design inspiré des standards e-commerce mondiaux (Amazon/Stripe)
//  */

// const InputGroup = ({ label, type = "text", value, onChange, placeholder, autoFocus, error, hint }) => (
//   <div className="flex flex-col gap-1 w-full">
//     <label className="text-[13px] font-bold text-[#111] ml-0.5">{label}</label>
//     <input 
//       type={type}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       autoFocus={autoFocus}
//       className={`w-full px-3 py-2 text-sm border ${error ? 'border-[#d00] shadow-[0_0_0_1px_#d00]' : 'border-[#888c8c]'} rounded-[3px] focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] outline-none transition-all placeholder:text-gray-400`}
//     />
//     {hint && <p className="text-[11px] text-gray-500 italic mt-0.5">{hint}</p>}
//   </div>
// );

// const PrimaryButton = ({ children, onClick, type = "button", variant = "amazon" }) => {
//   const variants = {
//     amazon: "bg-[#ffd814] hover:bg-[#f7ca00] border-[#fcd200] text-[#111]",
//     business: "bg-[#0067b8] hover:bg-[#005a9e] border-[#005a9e] text-white",
//     outline: "bg-white hover:bg-gray-50 border-[#adb1b1] text-[#111] shadow-sm",
//     success: "bg-[#2d8c3c] hover:bg-[#257331] border-[#257331] text-white"
//   };

//   return (
//     <button 
//       type={type}
//       onClick={onClick}
//       className={`w-full py-2 px-4 rounded-[8px] text-[13px] font-medium border transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${variants[variant]}`}
//     >
//       {children}
//     </button>
//   );
// };

// export default function NosServices() {
//   const [view, setView] = useState('login'); 
//   const [step, setStep] = useState(1); 
//   const [proStep, setProStep] = useState(1); 
//   const [loading, setLoading] = useState(false);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");
//   const [showHelp, setShowHelp] = useState(false);
//   const [error, setError] = useState("");
  
//   // États Pro
//   const [companyName, setCompanyName] = useState("");
//   const [rccm, setRccm] = useState("");
//   const [sector, setSector] = useState("");
//   const [files, setFiles] = useState([]);
//   const fileInputRef = useRef(null);

//   const handleContinue = (e) => {
//     e.preventDefault();
//     if (!email) {
//       setError("Saisissez votre adresse e-mail ou votre numéro de téléphone portable");
//       return;
//     }
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       setError("");
//       setStep(2);
//     }, 600);
//   };

//   const switchView = (newView) => {
//     setView(newView);
//     setStep(1);
//     setProStep(1);
//     setError("");
//     setShowHelp(false);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleFileChange = (e) => {
//     const uploadedFiles = Array.from(e.target.files);
//     setFiles([...files, ...uploadedFiles]);
//   };

//   const StepIndicator = ({ current }) => (
//     <div className="flex items-center gap-2 mb-8">
//       {[1, 2, 3, 4].map(i => (
//         <React.Fragment key={i}>
//           <div className={`w-8 h-1 rounded-full ${current >= i ? 'bg-[#0067b8]' : 'bg-gray-200'}`} />
//         </React.Fragment>
//       ))}
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-white flex flex-col items-center pt-4 md:pt-8 px-4 font-sans text-[#111] selection:bg-[#f3a84733]">
      
//       {/* Header / Logo */}
//       <div className="mb-4 cursor-pointer group flex flex-col items-center" onClick={() => switchView('login')}>
//         <div className="flex items-baseline">
//           <span className="text-3xl font-black tracking-tighter text-[#131921] group-hover:text-black transition-colors">goobol</span>
//           <span className="text-[10px] font-bold text-white bg-[#e77600] px-1 rounded ml-1 uppercase">Pro</span>
//         </div>
//         <div className="h-1 w-12 bg-[#e77600] rounded-full mt-[-4px] transform origin-left group-hover:scale-x-125 transition-transform"></div>
//       </div>

//       {/* Error Message Section */}
//       {error && (
//         <div className="w-full max-w-[350px] border border-[#c40000] bg-white rounded-[4px] p-4 mb-4 flex gap-3 animate-in fade-in zoom-in duration-200">
//           <AlertCircle className="text-[#c40000] shrink-0" size={32} strokeWidth={1.5} />
//           <div>
//             <h4 className="text-[#c40000] font-bold text-[17px] leading-tight mb-1">Un problème est survenu</h4>
//             <p className="text-[13px] text-[#111] leading-snug">{error}</p>
//           </div>
//         </div>
//       )}

//       {/* Main Content Area */}
//       <main className={`w-full ${view === 'registerPro' ? 'max-w-[440px]' : 'max-w-[350px]'} transition-all duration-300`}>
        
//         {/* LOGIN VIEW */}
//         {view === 'login' && (
//           <div className="border border-[#ddd] rounded-lg p-6 mb-5 bg-white shadow-sm">
//             <h1 className="text-[28px] font-normal mb-4 tracking-tight">S'identifier</h1>
            
//             <form onSubmit={handleContinue} className="space-y-4">
//               {step === 1 ? (
//                 <>
//                   <InputGroup 
//                     label="E-mail ou numéro de téléphone"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     autoFocus
//                   />
//                   <PrimaryButton type="submit">
//                     {loading ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div> : "Continuer"}
//                   </PrimaryButton>
//                 </>
//               ) : (
//                 <>
//                   <div className="flex items-center justify-between text-[13px]">
//                     <span className="font-medium text-gray-600">{email}</span>
//                     <button type="button" onClick={() => setStep(1)} className="text-[#0066c0] hover:text-[#c45500] hover:underline">Modifier</button>
//                   </div>
//                   <div className="flex flex-col gap-1">
//                     <div className="flex justify-between items-center">
//                       <label className="text-[13px] font-bold">Mot de passe</label>
//                       <button type="button" onClick={() => switchView('forgotPassword')} className="text-[13px] text-[#0066c0] hover:text-[#c45500] hover:underline">Mot de passe oublié ?</button>
//                     </div>
//                     <input 
//                       type="password" 
//                       autoFocus
//                       className="w-full px-3 py-2 text-sm border border-[#888c8c] rounded-[3px] focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] outline-none"
//                     />
//                   </div>
//                   <PrimaryButton type="button" onClick={() => alert('Connexion...')}>S'identifier</PrimaryButton>
//                 </>
//               )}
//             </form>

//             <p className="text-[12px] mt-4 leading-relaxed text-[#111]">
//               En continuant, vous acceptez les <span className="text-[#0066c0] hover:underline cursor-pointer">Conditions d'utilisation</span> et la <span className="text-[#0066c0] hover:underline cursor-pointer">Notice Protection de vos informations</span> de Goobol.
//             </p>

//             <button 
//               onClick={() => setShowHelp(!showHelp)} 
//               className="mt-6 flex items-center text-[13px] text-[#0066c0] hover:text-[#c45500] hover:underline group"
//             >
//               <ChevronRight size={14} className={`text-gray-400 transition-transform ${showHelp ? 'rotate-90' : ''}`} />
//               <span className="ml-1">Besoin d'aide ?</span>
//             </button>
            
//             {showHelp && (
//               <div className="ml-5 mt-2 space-y-1 animate-in slide-in-from-top-1 duration-200">
//                 <p className="text-[13px] text-[#0066c0] hover:underline cursor-pointer">Mot de passe oublié</p>
//                 <p className="text-[13px] text-[#0066c0] hover:underline cursor-pointer">Autres problèmes de connexion</p>
//               </div>
//             )}
//           </div>
//         )}

//         {/* REGISTER VIEW */}
//         {view === 'register' && (
//           <div className="border border-[#ddd] rounded-lg p-6 mb-5 bg-white">
//             <h1 className="text-[28px] font-normal mb-4 tracking-tight">Créer un compte</h1>
//             <form className="space-y-4">
//               <InputGroup label="Votre nom" placeholder="Prénom et nom" value={name} onChange={(e) => setName(e.target.value)} />
//               <InputGroup label="Numéro de téléphone ou e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
//               <InputGroup 
//                 label="Mot de passe" 
//                 type="password" 
//                 placeholder="Au moins 6 caractères" 
//                 hint="Les mots de passe doivent comporter au moins 6 caractères."
//               />
//               <InputGroup label="Vérifier le mot de passe" type="password" />
//               <PrimaryButton variant="amazon">Vérifier le numéro</PrimaryButton>
//             </form>
            
//             <div className="mt-8 pt-6 border-t border-gray-100">
//               <div className="text-[13px] flex flex-col gap-3">
//                 <div className="flex items-center gap-2">
//                    <Building2 size={16} className="text-[#0067b8]" />
//                    <p>Vous achetez pour votre entreprise ?</p>
//                 </div>
//                 <button onClick={() => switchView('registerPro')} className="text-[#0066c0] hover:underline font-medium text-left">Créer un compte professionnel gratuit</button>
//               </div>
              
//               <div className="mt-6 text-[13px]">
//                 Vous avez déjà un compte ? <button onClick={() => switchView('login')} className="text-[#0066c0] hover:underline font-medium inline-flex items-center gap-1">S'identifier <ChevronRight size={12} /></button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* BUSINESS REGISTER FLOW (AMAZON BUSINESS STYLE) */}
//         {view === 'registerPro' && (
//           <div className="border border-[#ddd] rounded-lg p-8 mb-5 bg-white shadow-sm animate-in fade-in duration-500">
//             <div className="flex items-center gap-3 mb-2">
//               <div className="p-2 bg-[#0067b8] rounded-lg text-white">
//                 <Briefcase size={20} />
//               </div>
//               <h1 className="text-2xl font-bold tracking-tight">Goobol Business</h1>
//             </div>
//             <p className="text-[13px] text-gray-500 mb-6">Créez un compte pour accéder aux prix HT et à la facturation professionnelle.</p>
            
//             <StepIndicator current={proStep} />

//             {proStep === 1 && (
//               <div className="space-y-5 animate-in slide-in-from-right-4 duration-300">
//                 <InputGroup label="Nom officiel de l'entreprise" placeholder="Ex: Sokin Sarl" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
//                 <InputGroup label="Numéro RCCM / ID Nat" placeholder="CD/GOM/RCCM/..." value={rccm} onChange={(e) => setRccm(e.target.value)} />
//                 <PrimaryButton variant="business" onClick={() => setProStep(2)}>
//                   Continuer <ArrowRight size={16} />
//                 </PrimaryButton>
//               </div>
//             )}

//             {proStep === 2 && (
//               <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
//                 <label className="text-[13px] font-bold">Sélectionnez votre secteur</label>
//                 <div className="grid grid-cols-1 gap-2">
//                   {['Commerce de détail', 'Construction', 'Santé', 'Éducation', 'Informatique'].map(s => (
//                     <button 
//                       key={s}
//                       onClick={() => {setSector(s); setProStep(3)}}
//                       className="flex items-center justify-between p-3 border border-[#ddd] rounded-lg hover:border-[#0067b8] hover:bg-blue-50 transition-all text-sm group"
//                     >
//                       {s} <ChevronRight size={14} className="text-gray-300 group-hover:text-[#0067b8]" />
//                     </button>
//                   ))}
//                 </div>
//                 <button onClick={() => setProStep(1)} className="text-[13px] text-[#0066c0] flex items-center gap-1"><ChevronLeft size={14} /> Retour</button>
//               </div>
//             )}

//             {proStep === 3 && (
//               <div className="space-y-5 animate-in slide-in-from-right-4 duration-300">
//                  <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3">
//                     <ShieldCheck size={20} className="text-[#0067b8] shrink-0" />
//                     <p className="text-[12px] text-blue-800 leading-snug">
//                       <strong>Vérification requise :</strong> Pour activer votre compte Business, nous devons valider votre document d'enregistrement officiel.
//                     </p>
//                  </div>

//                  <div 
//                   onClick={() => fileInputRef.current.click()}
//                   className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors group"
//                  >
//                     <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
//                       <Upload size={20} className="text-gray-400 group-hover:text-[#0067b8]" />
//                     </div>
//                     <p className="text-sm font-bold">Cliquez pour téléverser votre RCCM</p>
//                     <p className="text-[11px] text-gray-400 mt-1">PDF ou Image (Max 5 Mo)</p>
//                     <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
//                  </div>

//                  {files.length > 0 && (
//                    <div className="p-3 border rounded bg-white flex items-center justify-between animate-in fade-in">
//                      <div className="flex items-center gap-2">
//                         <FileText size={16} className="text-[#0067b8]" />
//                         <span className="text-xs font-medium truncate max-w-[200px]">{files[0].name}</span>
//                      </div>
//                      <X size={14} className="text-gray-400 cursor-pointer hover:text-red-500" onClick={() => setFiles([])} />
//                    </div>
//                  )}

//                  <PrimaryButton variant={files.length > 0 ? "business" : "outline"} onClick={() => files.length > 0 && setProStep(4)}>
//                     Finaliser la demande
//                  </PrimaryButton>
//               </div>
//             )}

//             {proStep === 4 && (
//               <div className="text-center py-4 animate-in zoom-in duration-500">
//                 <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <CheckCircle2 size={40} className="text-green-500" />
//                 </div>
//                 <h2 className="text-xl font-bold mb-2">Demande reçue</h2>
//                 <p className="text-[13px] text-gray-600 mb-6 px-4">
//                   Votre dossier pour <strong>{companyName}</strong> est en cours d'examen. Vous recevrez une confirmation par e-mail sous 24 heures.
//                 </p>
//                 <PrimaryButton variant="outline" onClick={() => switchView('login')}>Retour à l'accueil</PrimaryButton>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Separator and Create Account Button for Login View */}
//         {view === 'login' && step === 1 && (
//           <div className="animate-in fade-in duration-700 delay-300">
//             <div className="relative flex items-center justify-center my-6">
//               <div className="w-full border-t border-[#e7e7e7]"></div>
//               <span className="absolute bg-white px-2 text-[12px] text-[#767676]">Nouveau chez Goobol ?</span>
//             </div>
//             <PrimaryButton variant="outline" onClick={() => switchView('register')}>Créer votre compte Goobol</PrimaryButton>
//           </div>
//         )}
//       </main>

//       {/* FOOTER - Identique Amazon */}
//       <footer className="w-full mt-auto pt-8 pb-10 border-t border-gray-100 bg-gradient-to-t from-gray-50 to-white">
//         <div className="max-w-[1000px] mx-auto px-4">
//           <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4">
//             {['Conditions d\'utilisation', 'Notice Protection de vos informations', 'Aide', 'Cookies', 'Annonces basées sur vos centres d’intérêt'].map(item => (
//               <a key={item} href="#" className="text-[11px] text-[#0066c0] hover:underline hover:text-[#c45500]">{item}</a>
//             ))}
//           </div>
//           <p className="text-[11px] text-[#555] text-center">
//             © 2024-{new Date().getFullYear()}, Goobol.cd, Inc. ou ses filiales. 
//             <span className="block mt-1 text-gray-400 italic">Plateforme de commerce B2B & B2C pour la RDC</span>
//           </p>
//         </div>
//       </footer>

//       {/* Style Global pour simuler la fonte Amazon Ember si nécessaire */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         body { background-color: #fff; }
//         input:focus { border-color: #e77600 !important; }
//       `}} />
//     </div>
//   );
// }
















































// import React, { useState, useRef } from 'react';
// import { 
//   ChevronRight, 
//   AlertCircle, 
//   Info, 
//   MessageSquare, 
//   Phone, 
//   Mail, 
//   Upload, 
//   CheckCircle2, 
//   Building2, 
//   Users, 
//   Truck,
//   FileText,
//   X
// } from 'lucide-react';

// /**
//  * Interface d'Authentification Avancée Goobol.cd
//  * Inclut le flux d'inscription Business avec téléchargement de documents
//  */
// export default function NosServices() {
//   const [view, setView] = useState('login'); // 'login', 'register', 'forgotPassword', 'customerService'
//   const [regStep, setRegStep] = useState(1); // 1: Compte, 2: Entreprise, 3: Documents, 4: Finition
//   const [loginStep, setLoginStep] = useState(1); // 1: Email, 2: Password
  
//   // Form States
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [companyName, setCompanyName] = useState("");
//   const [rccm, setRccm] = useState("");
//   const [files, setFiles] = useState([]);
  
//   const [error, setError] = useState("");
//   const [successMsg, setSuccessMsg] = useState("");
//   const fileInputRef = useRef(null);

//   // Simulation de navigation
//   const switchView = (newView) => {
//     setView(newView);
//     setRegStep(1);
//     setLoginStep(1);
//     setError("");
//     setSuccessMsg("");
//     window.scrollTo(0, 0);
//   };

//   const handleFileChange = (e) => {
//     const uploadedFiles = Array.from(e.target.files);
//     setFiles([...files, ...uploadedFiles]);
//   };

//   const removeFile = (index) => {
//     setFiles(files.filter((_, i) => i !== index));
//   };

//   // --- COMPOSANTS DE NAVIGATION ---
  
//   const Stepper = () => (
//     <div className="flex items-center justify-center space-x-4 mb-10 text-xs font-bold uppercase tracking-wider">
//       <div className={`flex items-center ${regStep >= 1 ? 'text-black' : 'text-gray-400'}`}>
//         <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${regStep >= 1 ? 'bg-black text-white' : 'bg-gray-200'}`}>1</span>
//         <span className="hidden md:inline">Création de compte</span>
//       </div>
//       <div className="w-8 h-[1px] bg-gray-300"></div>
//       <div className={`flex items-center ${regStep >= 2 ? 'text-black' : 'text-gray-400'}`}>
//         <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${regStep >= 2 ? 'bg-black text-white' : 'bg-gray-200'}`}>2</span>
//         <span className="hidden md:inline">Détails de l'entreprise</span>
//       </div>
//       <div className="w-8 h-[1px] bg-gray-300"></div>
//       <div className={`flex items-center ${regStep >= 3 ? 'text-black' : 'text-gray-400'}`}>
//         <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${regStep >= 3 ? 'bg-black text-white' : 'bg-gray-200'}`}>3</span>
//         <span className="hidden md:inline">Documents</span>
//       </div>
//       <div className="w-8 h-[1px] bg-gray-300"></div>
//       <div className={`flex items-center ${regStep >= 4 ? 'text-black' : 'text-gray-400'}`}>
//         <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${regStep >= 4 ? 'bg-black text-white' : 'bg-gray-200'}`}>4</span>
//         <span className="hidden md:inline">Finition</span>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#fcfcfc] flex flex-col font-sans text-[#111]">
      
//       {/* Header avec Logo */}
//       <header className="p-4 flex justify-between items-center bg-white border-b border-gray-100">
//         <div className="cursor-pointer flex items-baseline" onClick={() => switchView('login')}>
//           <span className="text-2xl font-black tracking-tighter text-[#131921]">goobol</span>
//           <span className="text-xs font-black text-orange-600 ml-0.5">business</span>
//           <span className="text-[10px] font-bold text-gray-400 ml-1">.cd</span>
//         </div>
//         {view === 'register' && <Stepper />}
//         <div className="w-24"></div> {/* Spacer */}
//       </header>

//       <main className="flex-grow flex items-start justify-center pt-8 px-4">
        
//         {/* VUE CONNEXION CLASSIQUE */}
//         {view === 'login' && (
//           <div className="w-full max-w-[350px] flex flex-col items-center">
//             <div className="w-full p-6 border border-gray-300 rounded-lg shadow-sm bg-white mb-6">
//               <h1 className="text-2xl font-medium mb-4">S'identifier</h1>
//               {loginStep === 1 ? (
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block text-sm font-bold mb-1">E-mail ou téléphone portable</label>
//                     <input 
//                       type="text" 
//                       value={email} 
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="w-full px-3 py-2 border border-gray-400 rounded focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none" 
//                     />
//                   </div>
//                   <button onClick={() => setLoginStep(2)} className="w-full bg-[#ffd814] hover:bg-[#f7ca00] py-1.5 rounded shadow-sm text-sm font-medium transition-colors">Continuer</button>
//                   <p className="text-xs text-gray-600">En continuant, vous acceptez les conditions de Goobol.</p>
//                   <button className="text-xs text-blue-700 flex items-center hover:underline hover:text-orange-700">
//                     <ChevronRight size={14} /> Besoin d'aide ?
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center text-sm">
//                     <span className="font-medium">{email}</span>
//                     <button onClick={() => setLoginStep(1)} className="text-blue-700 hover:underline">Modifier</button>
//                   </div>
//                   <div>
//                     <div className="flex justify-between mb-1">
//                       <label className="text-sm font-bold">Mot de passe</label>
//                       <button onClick={() => switchView('forgotPassword')} className="text-xs text-blue-700 hover:underline">Oublié ?</button>
//                     </div>
//                     <input 
//                       type="password" 
//                       className="w-full px-3 py-2 border border-gray-400 rounded focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none" 
//                     />
//                   </div>
//                   <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] py-1.5 rounded shadow-sm text-sm font-medium">S'identifier</button>
//                 </div>
//               )}
//             </div>
//             <div className="w-full flex items-center mb-4">
//               <div className="flex-grow border-t border-gray-300"></div>
//               <span className="px-3 text-xs text-gray-500">Nouveau chez Goobol Business ?</span>
//               <div className="flex-grow border-t border-gray-300"></div>
//             </div>
//             <button onClick={() => switchView('register')} className="w-full py-1.5 border border-gray-300 rounded shadow-sm text-sm bg-white hover:bg-gray-50">Créer votre compte professionnel</button>
//           </div>
//         )}

//         {/* VUE INSCRIPTION MULTI-ÉTAPES (Style Amazon Business) */}
//         {view === 'register' && (
//           <div className="w-full max-w-[1000px] flex flex-col md:flex-row bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            
//             {/* Colonne de Gauche : Formulaire */}
//             <div className="w-full md:w-1/2 p-8 md:p-12 border-r border-gray-100">
              
//               {regStep === 1 && (
//                 <div className="space-y-6">
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-2">Créons votre compte Goobol Business gratuit</h2>
//                     <p className="text-sm text-gray-600">Veuillez saisir une adresse e-mail professionnelle de préférence.</p>
//                   </div>
//                   <div className="space-y-4">
//                     <input type="email" placeholder="Saisissez votre adresse e-mail" className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
//                     <button onClick={() => setRegStep(2)} className="w-full bg-[#0067b8] hover:bg-[#005a9e] text-white py-3 rounded-lg font-bold transition-all shadow-md">Commencer</button>
//                   </div>
//                   <p className="text-sm text-center">Déjà client ? <button onClick={() => switchView('login')} className="text-blue-600 font-bold hover:underline">Connectez-vous</button></p>
//                 </div>
//               )}

//               {regStep === 2 && (
//                 <div className="space-y-6">
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-2">Détails de l'entreprise</h2>
//                     <p className="text-sm text-gray-600">Ces informations nous aident à vérifier votre éligibilité professionnelle.</p>
//                   </div>
//                   <div className="space-y-4">
//                     <div>
//                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Nom légal de l'entreprise</label>
//                       <input type="text" placeholder="Ex: Goobol Services SARL" className="w-full p-3 border border-gray-300 rounded-lg text-sm" />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Numéro RCCM / ID Nat</label>
//                       <input type="text" placeholder="CD/GOM/RCCM/..." className="w-full p-3 border border-gray-300 rounded-lg text-sm" />
//                     </div>
//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Type d'organisation</label>
//                         <select className="w-full p-3 border border-gray-300 rounded-lg text-sm bg-white">
//                           <option>Privée</option>
//                           <option>Publique / État</option>
//                           <option>ONG</option>
//                         </select>
//                       </div>
//                       <div>
//                         <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Secteur</label>
//                         <input type="text" placeholder="Ex: Technologie" className="w-full p-3 border border-gray-300 rounded-lg text-sm" />
//                       </div>
//                     </div>
//                     <button onClick={() => setRegStep(3)} className="w-full bg-[#0067b8] hover:bg-[#005a9e] text-white py-3 rounded-lg font-bold transition-all">Continuer vers les documents</button>
//                     <button onClick={() => setRegStep(1)} className="w-full text-sm text-gray-500 hover:underline">Retour</button>
//                   </div>
//                 </div>
//               )}

//               {regStep === 3 && (
//                 <div className="space-y-6">
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-2">Téléchargement des documents</h2>
//                     <p className="text-sm text-gray-600">Veuillez fournir une copie de votre certificat d'enregistrement (RCCM) ou ID National du gérant.</p>
//                   </div>
                  
//                   <div 
//                     onClick={() => fileInputRef.current?.click()}
//                     className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
//                   >
//                     <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
//                       <Upload className="text-blue-600" />
//                     </div>
//                     <p className="text-sm font-bold text-gray-700">Cliquez pour téléverser vos fichiers</p>
//                     <p className="text-xs text-gray-500 mt-1">PDF, JPG ou PNG (Max. 10 Mo par fichier)</p>
//                     <input 
//                       type="file" 
//                       multiple 
//                       className="hidden" 
//                       ref={fileInputRef}
//                       onChange={handleFileChange}
//                     />
//                   </div>

//                   {files.length > 0 && (
//                     <div className="space-y-2">
//                       <p className="text-xs font-bold text-gray-500 uppercase">Fichiers sélectionnés ({files.length})</p>
//                       {files.map((file, index) => (
//                         <div key={index} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
//                           <div className="flex items-center gap-3 overflow-hidden">
//                             <FileText size={18} className="text-blue-500 shrink-0" />
//                             <span className="text-xs font-medium truncate">{file.name}</span>
//                           </div>
//                           <button onClick={() => removeFile(index)} className="text-gray-400 hover:text-red-500">
//                             <X size={16} />
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   )}

//                   <div className="flex flex-col gap-3">
//                     <button 
//                       disabled={files.length === 0}
//                       onClick={() => setRegStep(4)} 
//                       className={`w-full py-3 rounded-lg font-bold transition-all shadow-md ${files.length > 0 ? 'bg-[#0067b8] hover:bg-[#005a9e] text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
//                     >
//                       Soumettre mon dossier
//                     </button>
//                     <button onClick={() => setRegStep(2)} className="text-sm text-gray-500 hover:underline">Précédent</button>
//                   </div>
//                 </div>
//               )}

//               {regStep === 4 && (
//                 <div className="text-center py-8 space-y-6">
//                   <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <CheckCircle2 size={48} className="text-green-600" />
//                   </div>
//                   <div>
//                     <h2 className="text-2xl font-bold text-gray-900 mb-2">Dossier en cours d'examen</h2>
//                     <p className="text-sm text-gray-600 leading-relaxed">
//                       Merci d'avoir rejoint Goobol Business ! Nos équipes vérifient vos documents. Vous recevrez une confirmation par e-mail sous 24 à 48 heures ouvrables.
//                     </p>
//                   </div>
//                   <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-left">
//                     <div className="flex gap-2 items-center mb-1">
//                       <Info size={16} className="text-yellow-700" />
//                       <span className="text-xs font-bold text-yellow-800 uppercase">Prochaine étape</span>
//                     </div>
//                     <p className="text-xs text-yellow-800">Une fois validé, vous pourrez inviter vos collaborateurs et configurer vos modes de paiement différés.</p>
//                   </div>
//                   <button onClick={() => switchView('login')} className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-black transition-all">Accéder à mon tableau de bord provisoire</button>
//                 </div>
//               )}
//             </div>

//             {/* Colonne de Droite : Valeur Ajoutée (Contenu des captures) */}
//             <div className="hidden md:block w-1/2 bg-[#f8f9fa] p-12">
//               <h3 className="text-2xl font-bold text-gray-800 mb-8">Une valeur ajoutée pour chaque type d'organisation</h3>
              
//               <div className="space-y-10">
//                 <div className="flex gap-6">
//                   <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
//                     <Building2 className="text-blue-600" size={24} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-lg text-gray-900 mb-1">Achetez plus, économisez plus</h4>
//                     <p className="text-sm text-gray-600 leading-relaxed">Du commerce à l'éducation, économisez sur plus de 60 millions de produits en achetant deux ou plus.</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-6">
//                   <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
//                     <Users className="text-blue-600" size={24} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-lg text-gray-900 mb-1">Mettez vos collaborateurs en relation</h4>
//                     <p className="text-sm text-gray-600 leading-relaxed">Créez des groupes, partagez les modes de paiement et gérez les fournitures sur différents sites.</p>
//                   </div>
//                 </div>

//                 <div className="flex gap-6">
//                   <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center">
//                     <Truck className="text-blue-600" size={24} />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-lg text-gray-900 mb-1">Livraison rapide et GRATUITE</h4>
//                     <p className="text-sm text-gray-600 leading-relaxed">Un seul abonnement Business Prime permet de bénéficier de la livraison gratuite illimitée pour toute l'organisation.</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mt-16 pt-8 border-t border-gray-200">
//                 <a href="#" className="text-blue-600 font-bold hover:underline text-sm">Découvrez toutes les fonctionnalités Goobol Business</a>
//               </div>
//             </div>

//           </div>
//         )}
//       </main>

//       {/* Footer Minimaliste */}
//       <footer className="p-8 text-center border-t border-gray-100 bg-white mt-8">
//         <div className="flex justify-center gap-6 text-[11px] text-blue-600 mb-4">
//           <a href="#" className="hover:underline">Conditions d'utilisation</a>
//           <a href="#" className="hover:underline">Protection des données</a>
//           <a href="#" className="hover:underline">Aide</a>
//         </div>
//         <p className="text-[11px] text-gray-400">© 2024-2026, Goobol.cd, Inc. Services Professionnels RDC.</p>
//       </footer>
//     </div>
//   );
// }