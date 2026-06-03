import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, AlertCircle, Info, Mail, CheckCircle, ArrowLeft, 
  Tag, Package, X, Star, ShoppingBag, Briefcase, CreditCard 
} from 'lucide-react';
import { apiFetch } from '../utils/api';

export default function Login() {
  const [view, setView] = useState('login'); 
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [csMode, setCsMode] = useState('menu'); 
  const [supportEmail, setSupportEmail] = useState("");
  const [supportMessage, setSupportMessage] = useState("");

  // États pour la souscription Vendeur / Pro
  const [proStep, setProStep] = useState(1);
  const [proEmail, setProEmail] = useState("");
  const [proPassword, setProPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(""); // standard, basique, pro
  const [userIdToPay, setUserIdToPay] = useState(null);

  const API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/auth_api.php';

  const switchView = (newView) => {
    setView(newView); setStep(1); setProStep(1); setCsMode('menu');
    setError(""); setSuccessMsg(""); setShowHelp(false); window.scrollTo(0, 0);
  };

  // Traitement Post-Connexion / Redirection Routée adaptative
  const handleRedirectByRole = (role) => {
    if (role === 'vendeur') {
      window.location.href = '/dashboard';
    } else if (role === 'admin') {
      window.location.href = '/dashboard-admin';
    } else {
      window.location.href = '/accueil';
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); setSuccessMsg("");
    if (!password) return setError("Veuillez saisir votre mot de passe");
    
    try {
        const data = await apiFetch(`${ACTION_URL()}?action=login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        if (data.requires_payment) {
          setError(data.message);
          setUserIdToPay(data.user_id);
          setSelectedPlan(data.plan);
          setView('registerPro');
          setProStep(4); // Envoyer à l'interface de paiement
          return;
        }

        if(data.success) {
            localStorage.setItem('user_session', JSON.stringify(data.user));
            handleRedirectByRole(data.role);
        } else {
            setError(data.message || "Identifiants invalides.");
        }
    } catch (err) { setError(`Erreur réseau : ${err.message}`); }
  };

  const handleRegisterClient = async (e) => {
    e.preventDefault();
    setError(""); setSuccessMsg("");
    try {
        const data = await apiFetch(`${API_URL}?action=register_client`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        if(data.success) {
            setSuccessMsg(data.message);
            setTimeout(() => switchView('login'), 2000);
        } else setError(data.message || "L'inscription a échoué.");
    } catch (err) { setError(`Erreur serveur : ${err.message}`); }
  };

  const handleRegisterPro = async () => {
    setError("");
    try {
        const data = await apiFetch(`${API_URL}?action=register_pro`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                email: proEmail, 
                password: proPassword, 
                companyName: companyName, 
                plan: selectedPlan 
            })
        });
        if(data.success) {
            setUserIdToPay(data.user_id);
            setProStep(4); // Redirection vers le guichet de paiement direct
        } else setError(data.message || "L'inscription pro a échoué.");
    } catch (err) { setError(`Erreur serveur : ${err.message}`); }
  };

  const executePaymentSimulation = async () => {
    setError("");
    try {
        const data = await apiFetch(`${API_URL}?action=simuler_paiement`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: userIdToPay })
        });
        if(data.success) {
            setProStep(5); // Étape Succès Finalisé
        } else setError(data.message || "Le paiement a échoué.");
    } catch (err) { setError(`Le traitement du paiement a échoué : ${err.message}`); }
  };

  const ACTION_URL = () => API_URL;

  return (
    <>
      {view === 'registerPro' ? (
        <div className="min-h-screen bg-[#fafafa] font-sans text-[#111]">
          <header className="bg-white border-b border-gray-300 flex items-center justify-between px-10 py-4 shadow-sm">
            <div className="flex items-center cursor-pointer" onClick={() => switchView('login')}>
              <span className="text-[26px] font-black tracking-tighter">goobol</span>
              <span className="text-[20px] font-bold text-[#e47911] ml-1">business</span>
            </div>
            <div className="hidden md:flex items-center text-[12px] font-bold text-gray-500 gap-4">
              <span className={proStep >= 1 ? 'text-black' : ''}>1. IDENTIFIANTS</span> <span>&rarr;</span>
              <span className={proStep >= 2 ? 'text-black' : ''}>2. FORFAIT</span> <span>&rarr;</span>
              <span className={proStep >= 3 ? 'text-black' : ''}>3. ENTREPRISE</span> <span>&rarr;</span>
              <span className={proStep === 4 ? 'text-orange-600' : ''}>4. PAIEMENT</span>
            </div>
          </header>
          
          <main className="max-w-[960px] mx-auto mt-10 px-4 mb-20">
            {error && <div className="p-3 mb-4 bg-red-100 text-red-700 rounded border border-red-400 text-sm flex items-center gap-2"><AlertCircle size={16}/>{error}</div>}
            
            <div className="bg-white border border-[#d5d9d9] rounded-lg flex flex-col md:flex-row overflow-hidden shadow-sm">
              <div className="flex-[1.2] p-10">
                
                {proStep === 1 && (
                  <div className="animate-in fade-in duration-300">
                    <h1 className="text-[28px] font-bold text-[#111] leading-tight mb-2">Créer votre compte Partenaire</h1>
                    <p className="text-[14px] text-gray-600 mb-6">Commencez à vendre sur Goobol.</p>
                    <div className="space-y-4">
                      <input type="email" placeholder="Adresse e-mail professionnelle" className="w-full border border-gray-400 px-3 py-2 rounded focus:border-[#e77600] outline-none" value={proEmail} onChange={(e) => setProEmail(e.target.value)} />
                      <input type="password" placeholder="Créer un mot de passe" className="w-full border border-gray-400 px-3 py-2 rounded focus:border-[#e77600] outline-none" value={proPassword} onChange={(e) => setProPassword(e.target.value)} />
                      <button onClick={() => { if(proEmail && proPassword) setProStep(2); else setError("Remplissez tous les champs."); }} className="w-full bg-[#136bba] hover:bg-[#005a9e] text-white py-2.5 rounded-[8px] font-medium text-[15px] shadow-sm transition-colors">Continuer</button>
                    </div>
                  </div>
                )}

                {proStep === 2 && (
                  <div className="animate-in slide-in-from-right-4 duration-300">
                    <button onClick={() => setProStep(1)} className="text-[#0066c0] hover:underline text-[13px] mb-4 flex items-center"><ArrowLeft size={14} className="mr-1"/> Retour</button>
                    <h1 className="text-[24px] font-bold text-[#111] mb-6">Choisissez votre forfait Partenaire</h1>
                    
                    <div className="space-y-4">
                      <label className={`block border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedPlan === 'standard' ? 'border-[#e77600] bg-orange-50' : 'border-gray-300 hover:border-gray-400'}`}>
                        <div className="flex items-start gap-3">
                          <input type="radio" name="plan" checked={selectedPlan === 'standard'} onChange={() => setSelectedPlan('standard')} />
                          <div>
                            <div className="flex items-center gap-2"><Tag size={18}/><h3 className="font-bold text-base">Standard (10$ à l'activation)</h3></div>
                            <p className="text-xs text-gray-600 mt-1">Vous payez la création du compte. Ensuite, vous payez une petite commission pour <b>chaque publication</b> de produit.</p>
                          </div>
                        </div>
                      </label>

                      <label className={`block border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedPlan === 'basique' ? 'border-[#e77600] bg-orange-50' : 'border-gray-300 hover:border-gray-400'}`}>
                        <div className="flex items-start gap-3">
                          <input type="radio" name="plan" checked={selectedPlan === 'basique'} onChange={() => setSelectedPlan('basique')} />
                          <div>
                            <div className="flex items-center gap-2"><ShoppingBag size={18}/><h3 className="font-bold text-base">Basique (Abonnement mensuel de 15$)</h3></div>
                            <p className="text-xs text-gray-600 mt-1">Idéal pour faire de la publicité et de la vente simple. Fonctionnalités limitées sur les inventaires.</p>
                          </div>
                        </div>
                      </label>

                      <label className={`block border-2 rounded-lg p-4 cursor-pointer transition-all ${selectedPlan === 'pro' ? 'border-[#e77600] bg-orange-50' : 'border-gray-300 hover:border-gray-400'}`}>
                        <div className="flex items-start gap-3">
                          <input type="radio" name="plan" checked={selectedPlan === 'pro'} onChange={() => setSelectedPlan('pro')} />
                          <div>
                            <div className="flex items-center gap-2"><Briefcase size={18} className="text-[#e77600]"/><h3 className="font-bold text-base text-[#e77600]">Professionnel (50$ à l'activation)</h3></div>
                            <p className="text-xs text-gray-600 mt-1">Vous débloquez une entreprise complète avec <b>toutes les fonctionnalités avancées</b> sans aucune restriction.</p>
                          </div>
                        </div>
                      </label>

                      <button onClick={() => { if(selectedPlan) setProStep(3); else setError("Veuillez choisir un forfait."); }} className="w-full mt-4 bg-[#136bba] hover:bg-[#005a9e] text-white py-2.5 rounded-[8px] font-medium text-[15px] shadow-sm">Valider le forfait</button>
                    </div>
                  </div>
                )}

                {proStep === 3 && (
                  <div className="animate-in slide-in-from-right-4 duration-300">
                    <button onClick={() => setProStep(2)} className="text-[#0066c0] hover:underline text-[13px] mb-4 flex items-center"><ArrowLeft size={14} className="mr-1"/> Retour</button>
  <h1 className="text-[28px] font-bold text-[#111] mb-6 block clear-both static">Détails de l'entreprise</h1>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[13px] font-bold mb-1">Raison sociale / Nom de la boutique</label>
                        <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full border border-[#888c8c] px-3 py-2 rounded focus:border-[#e77600] outline-none text-[14px]" placeholder="Ex: SOKIN Sarl" />
                      </div>
                      <button onClick={handleRegisterPro} className="w-full mt-4 bg-[#ffd814] hover:bg-[#f7ca00] text-black border border-[#fcd200] py-2.5 rounded-[8px] font-medium text-[15px] shadow-sm">Passer au paiement sécurisé</button>
                    </div>
                  </div>
                )}

                {/* ETAPE 4 : MODAL DE PAIEMENT DIRECT OBLIGATOIRE */}
                {proStep === 4 && (
                  <div className="animate-in zoom-in-95 data-order">
                    <div className="flex items-center gap-2 text-orange-600 mb-2"><CreditCard size={24}/><h2 className="text-xl font-bold">Guichet de Paiement Obligatoire</h2></div>
                    <p className="text-sm text-gray-600 mb-4">Pour finaliser l'inscription de <b>{companyName || 'votre commerce'}</b> au plan <b>{selectedPlan.toUpperCase()}</b>, veuillez solder les frais d'entrée.</p>
                    
                    <div className="bg-gray-50 p-4 border rounded-md mb-6">
                      <div className="flex justify-between text-sm mb-2"><span>Frais du forfait ({selectedPlan}) :</span><span className="font-bold">{selectedPlan === 'pro' ? '50.00 $' : selectedPlan === 'standard' ? '10.00 $' : '15.00 $'}</span></div>
                      <div className="flex justify-between text-base font-bold border-t pt-2 text-black"><span>Total à payer immédiatement :</span><span>{selectedPlan === 'pro' ? '50.00 $' : selectedPlan === 'standard' ? '10.00 $' : '15.00 $'}</span></div>
                    </div>

                    <button onClick={executePaymentSimulation} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow transition-colors flex items-center justify-center gap-2">
                      Simuler le paiement API (Mobile Money / Carte)
                    </button>
                  </div>
                )}

                {proStep === 5 && (
                  <div className="text-center py-10 animate-in zoom-in-95 duration-300">
                    <div className="w-16 h-16 bg-green-100 text-[#008a00] rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle size={36} /></div>
                    <h2 className="text-[24px] font-bold mb-3">Paiement reçu & Compte activé !</h2>
                    <p className="text-[14px] text-[#555] max-w-sm mx-auto mb-8">Votre compte Business ({selectedPlan.toUpperCase()}) est entièrement opérationnel.</p>
                    <button onClick={() => switchView('login')} className="bg-[#ffd814] border border-[#fcd200] px-8 py-2.5 rounded-[8px] text-[14px] font-medium hover:bg-[#f7ca00]">Accéder à mon Espace Connexion</button>
                  </div>
                )}
              </div>

              <div className="flex-1 bg-[#f6f6f6] border-t md:border-t-0 md:border-l border-[#d5d9d9] p-10 hidden md:block">
                <h2 className="text-[20px] font-bold text-[#111] mb-6">Pourquoi vendre sur Goobol ?</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Star className="text-[#e77600] shrink-0" size={24} />
                    <p className="text-[13px] text-gray-700">Accédez à des milliers d'acheteurs potentiels à Goma et partout au Congo.</p>
                  </div>
                  <div className="flex gap-4">
                    <Package className="text-[#e77600] shrink-0" size={24} />
                    <p className="text-[13px] text-gray-700">Gerez vos stocks, commissions et visuels à partir d'un espace de gestion unifié.</p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      ) : (
        /* ================= VUE STANDARD (LOGIN / INCRIPTION CLIENT) ================= */
        <div className="min-h-screen bg-white flex flex-col items-center pt-8 px-4 font-sans text-[#111]">
          <div className="mb-6 cursor-pointer flex items-baseline" onClick={() => switchView('login')}>
            <span className="text-3xl font-black tracking-tighter text-[#131921]">goobol</span>
            <span className="text-sm font-black text-yellow-600 ml-0.5">.cd</span>
          </div>

          {error && <div className="w-full max-w-[350px] border border-[#c40000] rounded-lg p-3 mb-4 text-[#c40000] text-sm bg-white shadow-sm flex items-center gap-2"><AlertCircle size={18}/> {error}</div>}
          {successMsg && <div className="w-full max-w-[350px] border border-green-600 rounded-lg p-3 mb-4 text-green-800 text-sm bg-green-50 shadow-sm flex items-center gap-2"><Info size={18}/> {successMsg}</div>}

          <div className="w-full max-w-[350px] p-6 border border-gray-300 rounded-lg shadow-sm mb-6 bg-white relative">
            
            {view === 'login' && (
              <>
                <h1 className="text-[28px] leading-tight font-medium mb-4">S'identifier</h1>
                {step === 1 ? (
                  <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); email ? setStep(2) : setError("Saisissez votre email."); }}>
                    <label className="block text-sm font-bold mb-1">E-mail Professionnel ou Personnel</label>
                    <input type="text" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md focus:border-[#e77600] outline-none text-sm" />
                    <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg text-sm font-medium">Continuer</button>
                  </form>
                ) : (
                  <form className="space-y-3" onSubmit={handleLogin}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="truncate font-medium text-xs text-gray-600">{email}</span>
                      <button type="button" onClick={() => setStep(1)} className="text-blue-700 text-xs">Modifier</button>
                    </div>
                    <input type="password" autoFocus placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md outline-none focus:border-[#e77600] text-sm" />
                    <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg text-sm font-medium">S'identifier</button>
                  </form>
                )}
              </>
            )}

            {view === 'register' && (
              <>
                <h1 className="text-[28px] leading-tight font-medium mb-4">Créer un compte</h1>
                <form className="space-y-4" onSubmit={handleRegisterClient}>
                  <input type="text" placeholder="Votre nom complet" value={name} onChange={(e)=>setName(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md outline-none focus:border-[#e77600] text-sm" required/>
                  <input type="email" placeholder="Adresse e-mail" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md outline-none focus:border-[#e77600] text-sm" required/>
                  <input type="password" placeholder="Mot de passe (min 6 car.)" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md outline-none focus:border-[#e77600] text-sm" required/>
                  <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg text-sm font-medium">Créer mon compte</button>
                </form>
                <div className="mt-5 text-[13px] border-t pt-4 text-center">
                  Vous possédez un commerce ? <br/>
                  <button onClick={() => switchView('registerPro')} className="text-blue-700 font-bold hover:underline mt-1">Ouvrir un compte Goobol Business</button>
                </div>
              </>
            )}

            {view === 'customerService' && (
              <div className="animate-in fade-in duration-300">
                {csMode === 'menu' && (
                  <>
                    <h1 className="text-[24px] font-medium mb-4">Assistance</h1>
                    <button onClick={() => setCsMode('email')} className="w-full flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 text-left">
                      <div className="flex items-center gap-3"><Mail size={20}/><p className="text-sm font-bold">Ouvrir un ticket support</p></div>
                    </button>
                    <button onClick={() => switchView('login')} className="w-full mt-6 text-center text-sm font-bold text-blue-700">Retour</button>
                  </>
                )}
                {csMode === 'email' && (
                  <div>
                    <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-base">Nous écrire</h3><button onClick={() => setCsMode('menu')}><X size={18}/></button></div>
                    <div className="space-y-3">
                      <input type="email" placeholder="Votre email" onChange={(e)=>setSupportEmail(e.target.value)} className="w-full border p-2 rounded text-sm outline-none" />
                      <textarea placeholder="Votre message..." onChange={(e)=>setSupportMessage(e.target.value)} className="w-full border p-2 rounded text-sm h-24 outline-none"></textarea>
                      <button className="w-full bg-black text-white py-2 rounded font-bold text-sm">Envoyer</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {view === 'login' && (
              <div className="mt-6 border-t pt-4">
                <button type="button" onClick={() => setShowHelp(!showHelp)} className="flex items-center text-xs text-blue-700 font-medium">
                  <ChevronRight size={14} className={`transition-transform ${showHelp ? 'rotate-90' : ''}`} />
                  <span className="ml-1">Besoin d'aide pour vos accès ?</span>
                </button>
                {showHelp && (
                  <ul className="mt-2 ml-4 text-xs space-y-2">
                    <li><button onClick={() => switchView('customerService')} className="text-blue-700 hover:underline">Contacter un administrateur Goobol</button></li>
                  </ul>
                )}
              </div>
            )}
          </div>

          {view === 'login' && step === 1 && (
            <button onClick={() => switchView('register')} className="w-full max-w-[350px] bg-white border border-gray-300 py-1.5 rounded-lg shadow-sm text-sm font-medium mb-4 hover:bg-gray-50">Créer votre compte Goobol</button>
          )}
        </div>
      )}
    </>
  );
}