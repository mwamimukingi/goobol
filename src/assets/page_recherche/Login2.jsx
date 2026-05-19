import React from 'react';

export default function Login2() {
  return (
    <div>
      {/* Tout ton code HTML/Amazon ici */}
      <h1>Page Login 2</h1>
    </div>
  );
}



// import React, { useState } from 'react';
// import { 
//   ChevronRight, AlertCircle, Info, MessageSquare, Phone, Mail,
//   CheckCircle, ArrowLeft, Tag, UserPlus, Package, Sparkles
// } from 'lucide-react';

// /**
//  * Interface d'Authentification complète pour Goobol.cd
//  * Gère la Connexion, l'Inscription, la Récupération, le Service Client
//  * ET la Création de compte Professionnel (Style Amazon Business)
//  */
// export default function App() {
//   const [view, setView] = useState('login'); // 'login', 'register', 'forgotPassword', 'customerService', 'registerPro'
//   const [step, setStep] = useState(1); // Pour le login: 1: Email, 2: Mot de passe
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");
//   const [showHelp, setShowHelp] = useState(false);
//   const [error, setError] = useState("");
//   const [successMsg, setSuccessMsg] = useState("");

//   // Nouveaux états pour le compte Professionnel
//   const [proStep, setProStep] = useState(1);
//   const [proEmail, setProEmail] = useState("");
//   const [companyName, setCompanyName] = useState("");
//   const [businessType, setBusinessType] = useState("");

//   // Gestion du passage à l'étape mot de passe
//   const handleContinue = (e) => {
//     e.preventDefault();
//     if (!email) {
//       setError("Veuillez saisir votre adresse e-mail ou votre numéro de téléphone portable");
//       return;
//     }
//     setError("");
//     setStep(2);
//   };

//   // Simulation de récupération de mot de passe
//   const handleForgotPassword = (e) => {
//     e.preventDefault();
//     if (!email) {
//       setError("Veuillez saisir votre adresse e-mail ou votre numéro de téléphone portable pour continuer");
//       return;
//     }
//     setError("");
//     setSuccessMsg("Si cet e-mail est associé à un compte, vous recevrez des instructions pour réinitialiser votre mot de passe.");
//   };

//   // Réinitialisation lors du changement de vue
//   const switchView = (newView) => {
//     setView(newView);
//     setStep(1);
//     setProStep(1);
//     setError("");
//     setSuccessMsg("");
//     setShowHelp(false);
//     window.scrollTo(0, 0);
//   };

//   return (
//     <>
//       {/* VUE CREATION DE COMPTE PRO (DESIGN EXACT AMAZON BUSINESS) */}
//       {view === 'registerPro' ? (
//         <div className="min-h-screen bg-[#fafafa] font-sans text-[#111]">
//           {/* HEADER EXACT DE L'IMAGE */}
//           <header className="bg-[#fafafa] border-b border-gray-300 flex flex-col md:flex-row items-center justify-between px-10 py-5">
//             <div className="flex items-center cursor-pointer mb-4 md:mb-0" onClick={() => switchView('login')}>
//               <span className="text-[26px] font-black tracking-tighter">goobol</span>
//               <span className="text-[20px] font-bold text-[#e47911] ml-1">business</span>
//             </div>
            
//             {/* Stepper : 1, 2, 3 */}
//             <div className="flex items-center text-[11px] font-bold text-gray-500 gap-3">
//               <div className="flex items-center gap-2 text-black">
//                 <span className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-white ${proStep >= 1 ? 'bg-black' : 'bg-gray-400'}`}>
//                   {proStep > 1 ? <CheckCircle size={14} /> : "1"}
//                 </span>
//                 <span>CRÉATION DE COMPTE</span>
//               </div>
//               <div className="w-8 h-[1px] bg-gray-300"></div>
              
//               <div className={`flex items-center gap-2 ${proStep >= 2 ? 'text-black' : ''}`}>
//                 <span className={`w-[22px] h-[22px] rounded-full flex items-center justify-center ${proStep >= 2 ? 'bg-black text-white' : 'border border-gray-400'}`}>
//                   {proStep > 2 ? <CheckCircle size={14} /> : "2"}
//                 </span>
//                 <span>DÉTAILS DE L'ENTREPRISE</span>
//               </div>
//               <div className="w-8 h-[1px] bg-gray-300"></div>
              
//               <div className={`flex items-center gap-2 ${proStep >= 3 ? 'text-black' : ''}`}>
//                 <span className={`w-[22px] h-[22px] rounded-full flex items-center justify-center ${proStep >= 3 ? 'bg-black text-white' : 'border border-gray-400'}`}>
//                   3
//                 </span>
//                 <span>FINITION</span>
//               </div>
//             </div>
//             <div className="hidden md:block w-[200px]"></div> {/* Pour équilibrer le header comme sur l'image */}
//           </header>
          
//           {/* CARTE PRINCIPALE EXACTE */}
//           <main className="max-w-[960px] mx-auto mt-10 px-4 mb-20">
//             <div className="bg-white border border-[#d5d9d9] rounded-lg flex flex-col md:flex-row overflow-hidden">
              
//               {/* Colonne Gauche - Formulaire */}
//               <div className="flex-[1.1] p-10 bg-white">
//                 {proStep === 1 && (
//                   <div className="animate-in fade-in duration-300">
//                     <h1 className="text-[28px] font-bold text-[#111] leading-tight mb-4">
//                       Créons votre compte Goobol Business gratuit
//                     </h1>
//                     <p className="text-[15px] text-[#111] mb-5">
//                       Veuillez saisir une adresse e-mail. Une adresse e-mail professionnelle est préférable.
//                     </p>
//                     <div className="space-y-5">
//                       <input 
//                         type="email" 
//                         placeholder="Saisissez votre adresse e-mail"
//                         className="w-full border border-[#888c8c] px-3 py-2 rounded focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] outline-none text-[14px]"
//                         value={proEmail}
//                         onChange={(e) => setProEmail(e.target.value)}
//                         autoFocus
//                       />
//                       <button 
//                         onClick={() => { if(proEmail) setProStep(2); }}
//                         className="w-full bg-[#136bba] hover:bg-[#005a9e] text-white py-2 rounded-[8px] font-medium text-[14px] shadow-sm transition-colors"
//                       >
//                         Commencer
//                       </button>
//                     </div>
//                     <p className="mt-6 text-[14px] text-[#111]">
//                       Déjà client Goobol Business ? <button onClick={() => switchView('login')} className="text-[#0066c0] hover:text-[#c45500] hover:underline cursor-pointer">Connectez-vous</button>
//                     </p>
//                   </div>
//                 )}

//                 {proStep === 2 && (
//                   <div className="animate-in slide-in-from-right-4 duration-300">
//                     <button onClick={() => setProStep(1)} className="text-[#0066c0] hover:underline text-[13px] mb-4 flex items-center"><ArrowLeft size={14} className="mr-1"/> Retour</button>
//                     <h1 className="text-[28px] font-bold text-[#111] mb-6">Détails de l'entreprise</h1>
//                     <div className="space-y-4">
//                       <div>
//                         <label className="block text-[13px] font-bold mb-1">Raison sociale (Nom légal)</label>
//                         <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full border border-[#888c8c] px-3 py-2 rounded focus:border-[#e77600] outline-none text-[14px]" placeholder="Ex: SOKIN Sarl" />
//                       </div>
//                       <div>
//                         <label className="block text-[13px] font-bold mb-1">Type d'organisation</label>
//                         <select value={businessType} onChange={(e) => setBusinessType(e.target.value)} className="w-full border border-[#888c8c] px-3 py-2 rounded focus:border-[#e77600] outline-none text-[14px] bg-white">
//                           <option value="">Sélectionnez un type</option>
//                           <option value="privee">Société Privée</option>
//                           <option value="education">Éducation / Santé</option>
//                           <option value="publique">Institution Publique</option>
//                         </select>
//                       </div>
//                       <button 
//                         onClick={() => setProStep(3)}
//                         className="w-full mt-4 bg-[#136bba] hover:bg-[#005a9e] text-white py-2 rounded-[8px] font-medium text-[14px] shadow-sm transition-colors"
//                       >
//                         Continuer
//                       </button>
//                     </div>
//                   </div>
//                 )}

//                 {proStep === 3 && (
//                   <div className="text-center py-10 animate-in zoom-in-95 duration-300">
//                     <div className="w-16 h-16 bg-green-100 text-[#008a00] rounded-full flex items-center justify-center mx-auto mb-4">
//                       <CheckCircle size={36} />
//                     </div>
//                     <h2 className="text-[24px] font-bold mb-3">Demande enregistrée</h2>
//                     <p className="text-[14px] text-[#555] max-w-sm mx-auto mb-8">
//                       Votre demande pour <strong>{companyName}</strong> a été transmise à nos services. Nous vérifions les informations de votre entreprise.
//                     </p>
//                     <button 
//                       onClick={() => switchView('login')}
//                       className="bg-[#ffd814] border border-[#fcd200] px-8 py-2 rounded-[8px] text-[13px] font-medium hover:bg-[#f7ca00]"
//                     >
//                       Retourner à l'accueil
//                     </button>
//                   </div>
//                 )}
//               </div>

//               {/* Colonne Droite - Valeur Ajoutée EXACTE */}
//               <div className="flex-1 bg-[#f6f6f6] border-t md:border-t-0 md:border-l border-[#d5d9d9] p-10 flex flex-col justify-between">
//                 <div>
//                   <h2 className="text-[24px] font-normal text-[#111] leading-tight mb-8">Une valeur ajoutée pour chaque type d'organisation</h2>
                  
//                   <div className="space-y-8">
//                     {/* Atout 1 */}
//                     <div className="flex gap-4">
//                       <div className="mt-0.5"><Tag className="text-[#333]" size={26} /></div>
//                       <div>
//                         <h3 className="font-bold text-[15px] text-[#111] mb-1">Achetez plus, économisez plus</h3>
//                         <p className="text-[13px] text-[#111] leading-relaxed">
//                           Du commerce à l'éducation, économisez sur plus de 60 millions de produits en en achetant deux ou plus.
//                         </p>
//                       </div>
//                     </div>

//                     {/* Atout 2 */}
//                     <div className="flex gap-4">
//                       <div className="mt-0.5"><UserPlus className="text-[#333]" size={26} /></div>
//                       <div>
//                         <h3 className="font-bold text-[15px] text-[#111] mb-1">Mettez vos collaborateurs en relation</h3>
//                         <p className="text-[13px] text-[#111] leading-relaxed">
//                           Créez des groupes, partagez les modes de paiement et gérez les fournitures sur différents sites.
//                         </p>
//                       </div>
//                     </div>

//                     {/* Atout 3 */}
//                     <div className="flex gap-4">
//                       <div className="mt-0.5 relative">
//                         <Package className="text-[#333]" size={26} />
//                         <Sparkles className="absolute -top-1 -right-2 text-[#333]" size={14} />
//                       </div>
//                       <div>
//                         <h3 className="font-bold text-[15px] text-[#111] mb-1">Bénéficiez d'une livraison rapide et GRATUITE avec Business Prime</h3>
//                         <p className="text-[13px] text-[#111] leading-relaxed">
//                           Un seul abonnement Business Prime vous permet de bénéficier de la livraison gratuite illimitée sur les commandes éligibles pour l'ensemble de votre organisation.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-14 text-center">
//                   <button className="text-[13px] text-[#555] hover:text-[#c45500] hover:underline underline-offset-2">Découvrez Goobol Business</button>
//                 </div>
//               </div>
//             </div>
//           </main>
//         </div>
//       ) : (
//         /* VUES CLASSIQUES (LOGIN, REGISTER, ETC) */
//         <div className="min-h-screen bg-white flex flex-col items-center pt-8 px-4 font-sans text-[#111]">
          
//           {/* Logo Goobol */}
//           <div className="mb-6 cursor-pointer flex items-baseline" onClick={() => switchView('login')}>
//             <span className="text-3xl font-black tracking-tighter text-[#131921]">goobol</span>
//             <span className="text-sm font-black text-yellow-600 ml-0.5">.cd</span>
//           </div>

//           {/* Message d'erreur */}
//           {error && (
//             <div className="w-full max-w-[350px] border border-[#c40000] rounded-lg p-4 mb-4 flex gap-3 items-start animate-in fade-in zoom-in duration-200 shadow-sm">
//               <AlertCircle className="text-[#c40000] shrink-0" size={24} />
//               <div>
//                 <h4 className="text-[#c40000] font-bold text-base leading-tight">Un problème est survenu</h4>
//                 <p className="text-sm">{error}</p>
//               </div>
//             </div>
//           )}

//           {/* Message de succès */}
//           {successMsg && (
//             <div className="w-full max-w-[350px] border border-green-600 rounded-lg p-4 mb-4 flex gap-3 items-start animate-in fade-in zoom-in duration-200 shadow-sm bg-green-50">
//               <Info className="text-green-700 shrink-0" size={24} />
//               <div>
//                 <h4 className="text-green-800 font-bold text-base leading-tight">E-mail envoyé</h4>
//                 <p className="text-sm text-green-700">{successMsg}</p>
//                 <button onClick={() => switchView('login')} className="mt-2 text-sm font-bold text-blue-700 hover:underline">Retourner à la connexion</button>
//               </div>
//             </div>
//           )}

//           {/* CARTE PRINCIPALE */}
//           <div className="w-full max-w-[350px] p-6 border border-gray-300 rounded-lg shadow-sm mb-6 bg-white">
            
//             {view === 'login' && (
//               <>
//                 <h1 className="text-[28px] leading-tight font-medium mb-4">S'identifier</h1>
//                 {step === 1 ? (
//                   <form className="space-y-3" onSubmit={handleContinue}>
//                     <div>
//                       <label className="block text-sm font-bold mb-1 ml-0.5">Adresse e-mail ou numéro de téléphone portable</label>
//                       <input 
//                         type="text" autoFocus value={email} onChange={(e) => setEmail(e.target.value)}
//                         className={`w-full px-3 py-1.5 border ${error ? 'border-[#c40000] ring-1 ring-[#c40000]' : 'border-gray-400'} rounded-md shadow-inner focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none transition-all`}
//                       />
//                     </div>
//                     <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg shadow-sm text-sm font-medium transition-colors">Continuer</button>
//                   </form>
//                 ) : (
//                   <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
//                     <div className="flex items-center justify-between text-sm mb-1">
//                       <span className="truncate max-w-[200px] font-medium">{email}</span>
//                       <button type="button" onClick={() => setStep(1)} className="text-blue-700 hover:text-[#c45500] hover:underline text-xs">Modifier</button>
//                     </div>
//                     <div>
//                       <div className="flex justify-between items-center mb-1">
//                         <label className="text-sm font-bold ml-0.5">Mot de passe</label>
//                         <button type="button" onClick={() => switchView('forgotPassword')} className="text-xs text-blue-700 hover:text-[#c45500] hover:underline">Mot de passe oublié ?</button>
//                       </div>
//                       <input 
//                         type="password" autoFocus value={password} onChange={(e) => setPassword(e.target.value)}
//                         className={`w-full px-3 py-1.5 border ${error ? 'border-[#c40000] ring-1 ring-[#c40000]' : 'border-gray-400'} rounded-md shadow-inner focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none transition-all`}
//                       />
//                     </div>
//                     <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg shadow-sm text-sm font-medium transition-colors">S'identifier</button>
//                   </form>
//                 )}
//                 <p className="text-xs mt-4 leading-normal text-gray-800">
//                   En continuant, vous acceptez les <a href="#" className="text-blue-700 hover:text-[#c45500] hover:underline">Conditions d'utilisation</a> et la <a href="#" className="text-blue-700 hover:text-[#c45500] hover:underline">Notice Protection de vos informations personnelles</a> de Goobol.
//                 </p>
//               </>
//             )}

//             {view === 'register' && (
//               <>
//                 <h1 className="text-[28px] leading-tight font-medium mb-4">Créer un compte</h1>
//                 <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
//                   <div>
//                     <label className="block text-sm font-bold mb-1 ml-0.5">Votre nom</label>
//                     <input type="text" placeholder="Prénom et nom de famille" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md shadow-inner focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold mb-1 ml-0.5">Numéro de téléphone portable ou adresse e-mail</label>
//                     <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md shadow-inner focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none text-sm" />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-bold mb-1 ml-0.5">Mot de passe</label>
//                     <input type="password" placeholder="Au moins 6 caractères" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-1.5 border border-gray-400 rounded-md shadow-inner focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none text-sm" />
//                     <div className="flex items-center gap-1.5 mt-1 text-[11px] text-gray-600 italic leading-tight">
//                       <Info size={12} className="text-blue-600 shrink-0" /> Les mots de passe doivent comporter au moins 6 caractères.
//                     </div>
//                   </div>
//                   <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg shadow-sm text-sm font-medium transition-colors mt-2">Continuer</button>
//                 </form>
//                 <div className="mt-6 text-xs space-y-4">
//                   <p className="leading-normal text-gray-800">En créant un compte, vous acceptez les <a href="#" className="text-blue-700 hover:text-[#c45500] hover:underline">Conditions d'utilisation</a> et la <a href="#" className="text-blue-700 hover:text-[#c45500] hover:underline">Notice Protection de vos informations personnelles</a> de Goobol.</p>
//                   <hr className="border-gray-200" />
//                   <div className="text-sm">Vous avez déjà un compte ? <button onClick={() => switchView('login')} className="text-blue-700 hover:text-[#c45500] hover:underline inline-flex items-center">Identifiez-vous <ChevronRight size={14} /></button></div>
                  
//                   {/* AJOUT: Lien vers la création de compte professionnel ici aussi */}
//                   <div className="text-sm mt-2">
//                     Vous achetez pour le travail ? <button onClick={() => switchView('registerPro')} className="text-blue-700 hover:text-[#c45500] hover:underline font-bold inline-flex items-center">Créez un compte pro</button>
//                   </div>
//                 </div>
//               </>
//             )}

//             {view === 'forgotPassword' && (
//               <>
//                 <h1 className="text-[28px] leading-tight font-medium mb-2">Assistance mot de passe</h1>
//                 <p className="text-sm mb-4">Saisissez l'adresse e-mail ou le numéro de téléphone portable associé à votre compte Goobol.</p>
//                 <form className="space-y-4" onSubmit={handleForgotPassword}>
//                   <div>
//                     <label className="block text-sm font-bold mb-1 ml-0.5">Adresse e-mail ou numéro de téléphone portable</label>
//                     <input 
//                       type="text" autoFocus value={email} onChange={(e) => setEmail(e.target.value)}
//                       className="w-full px-3 py-1.5 border border-gray-400 rounded-md shadow-inner focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] outline-none text-sm"
//                     />
//                   </div>
//                   <button type="submit" className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-1.5 rounded-lg shadow-sm text-sm font-medium transition-colors">Continuer</button>
//                 </form>
//                 <div className="mt-6 pt-4 border-t">
//                   <h4 className="text-sm font-bold mb-1">Vous avez changé d'adresse e-mail ?</h4>
//                   <p className="text-xs text-gray-700 leading-normal">
//                     Si vous n'utilisez plus l'adresse e-mail associée à votre compte Goobol, vous pouvez contacter le <button onClick={() => switchView('customerService')} className="text-blue-700 hover:underline">Service Client</button> pour vous aider à rétablir l'accès à votre compte.
//                   </p>
//                 </div>
//               </>
//             )}

//             {view === 'customerService' && (
//               <>
//                 <h1 className="text-[24px] leading-tight font-medium mb-4 text-[#232f3e]">Service Client Goobol</h1>
//                 <div className="space-y-6">
//                   <div className="bg-gray-50 p-3 rounded border border-gray-200">
//                     <p className="text-sm text-gray-800 font-medium mb-2 italic">"Je n'ai plus accès à mon e-mail."</p>
//                     <p className="text-xs text-gray-600">Pour votre sécurité, nous devons vérifier votre identité avant de modifier vos informations de contact.</p>
//                   </div>

//                   <div className="space-y-4">
//                     <button className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left group">
//                       <div className="flex items-center gap-3">
//                         <MessageSquare size={20} className="text-gray-500 group-hover:text-yellow-600" />
//                         <div>
//                           <p className="text-sm font-bold text-gray-800">Chat en direct</p>
//                           <p className="text-xs text-gray-500">Disponible 24h/24, 7j/7</p>
//                         </div>
//                       </div>
//                       <ChevronRight size={16} className="text-gray-400" />
//                     </button>

//                     <button className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left group">
//                       <div className="flex items-center gap-3">
//                         <Phone size={20} className="text-gray-500 group-hover:text-yellow-600" />
//                         <div>
//                           <p className="text-sm font-bold text-gray-800">Demander un rappel</p>
//                           <p className="text-xs text-gray-500">Nous vous appelons immédiatement</p>
//                         </div>
//                       </div>
//                       <ChevronRight size={16} className="text-gray-400" />
//                     </button>

//                     <button className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left group">
//                       <div className="flex items-center gap-3">
//                         <Mail size={20} className="text-gray-500 group-hover:text-yellow-600" />
//                         <div>
//                           <p className="text-sm font-bold text-gray-800">Envoyer un e-mail</p>
//                           <p className="text-xs text-gray-500">Réponse sous 24 heures</p>
//                         </div>
//                       </div>
//                       <ChevronRight size={16} className="text-gray-400" />
//                     </button>
//                   </div>

//                   <button 
//                     onClick={() => switchView('login')}
//                     className="w-full mt-4 text-center text-sm font-medium text-blue-700 hover:text-[#c45500] hover:underline"
//                   >
//                     Retourner à la page d'accueil
//                   </button>
//                 </div>
//               </>
//             )}

//             {/* SECTION AIDE (Besoin d'aide ?) */}
//             {view !== 'forgotPassword' && view !== 'customerService' && (
//               <div className="mt-6 border-t pt-4">
//                 <button 
//                   type="button" onClick={() => setShowHelp(!showHelp)}
//                   className="flex items-center text-sm text-blue-700 hover:text-[#c45500] hover:underline group focus:outline-none"
//                 >
//                   <ChevronRight size={14} className={`transition-transform duration-200 ${showHelp ? 'rotate-90 text-[#c45500]' : 'text-gray-400'}`} />
//                   <span className="ml-1">Besoin d'aide ?</span>
//                 </button>
//                 {showHelp && (
//                   <div className="mt-2 ml-4 animate-in slide-in-from-top-1 duration-200">
//                     <ul className="text-xs space-y-2">
//                       <li><button onClick={() => switchView('forgotPassword')} className="text-blue-700 hover:text-[#c45500] hover:underline">Mot de passe oublié</button></li>
//                       <li><button onClick={() => switchView('customerService')} className="text-blue-700 hover:text-[#c45500] hover:underline text-left">Autres problèmes de connexion / Service Client</button></li>
//                     </ul>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>

//           {view === 'login' && step === 1 && (
//             <>
//               <div className="w-full max-w-[350px] relative flex items-center justify-center mb-4">
//                 <div className="w-full border-t border-gray-300 absolute"></div>
//                 <span className="bg-white px-2 text-xs text-gray-500 relative z-10 font-medium">Nouveau chez Goobol ?</span>
//               </div>
//               <button onClick={() => switchView('register')} className="w-full max-w-[350px] bg-white hover:bg-gray-50 border border-gray-300 py-2 rounded-lg shadow-sm text-sm font-medium transition-colors mb-4">Créer votre compte Goobol</button>
              
//               {/* AJOUT : ACCÈS DIRECT AU COMPTE PRO DEPUIS LE LOGIN */}
//               <div className="w-full max-w-[350px] mt-4 p-4 bg-gray-50 border border-gray-200 rounded text-center">
//                 <p className="text-[13px] font-bold mb-2 text-[#111]">Achat professionnel ?</p>
//                 <button onClick={() => switchView('registerPro')} className="text-[#0066c0] hover:underline hover:text-[#c45500] text-[13px] font-medium">
//                   Créer un compte professionnel gratuit
//                 </button>
//               </div>
//             </>
//           )}

//           {/* FOOTER */}
//           <footer className="w-full max-w-[1000px] border-t border-gray-200 mt-auto pt-8 pb-12 bg-gradient-to-t from-gray-50 to-white">
//             <div className="flex justify-center flex-wrap gap-x-8 gap-y-2 text-[11px] text-blue-700 mb-3 font-medium">
//               <a href="#" className="hover:text-[#c45500] hover:underline">Conditions d'utilisation</a>
//               <a href="#" className="hover:text-[#c45500] hover:underline">Notice Protection de vos informations personnelles</a>
//               <button onClick={() => switchView('customerService')} className="hover:text-[#c45500] hover:underline">Aide</button>
//             </div>
//             <p className="text-[11px] text-gray-500 text-center">© 2024-2026, Goobol.cd, Inc. ou ses filiales.</p>
//           </footer>
//         </div>
//       )}
//     </>
//   );
// }