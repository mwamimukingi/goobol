// import React, { useState, useEffect, useCallback } from 'react';
// import { 
//   Menu, X, User, ShoppingBag, Search, MapPin, 
//   ChevronDown, ChevronRight, ChevronUp, ArrowLeft, 
//   Globe, Bell, ShieldCheck, Zap, Star, Sparkles, Send, Bot, Loader2
// } from 'lucide-react';

// // --- CONFIGURATION GEMINI API ---
// const apiKey = ""; // La clé est fournie par l'environnement d'exécution

// // --- DONNÉES ET CONFIGURATION ---

// const HERO_SLIDES = [
//   {
//     image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80",
//     title: "Ventes Flash de la Semaine",
//     subtitle: "Jusqu'à -50% sur l'électronique",
//     color: "from-blue-900/80"
//   },
//   {
//     image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
//     title: "Nouvelle Collection Mode",
//     subtitle: "Le style n'attend pas",
//     color: "from-purple-900/80"
//   },
//   {
//     image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80",
//     title: "Tout pour votre Maison",
//     subtitle: "Décoration et Cuisine premium",
//     color: "from-emerald-900/80"
//   }
// ];

// const ALL_PRODUCTS = [
//   { id: 1, name: "MacBook Pro M3", category: "Électronique", price: 1299, image: "https://images.unsplash.com/photo-1517336714460-45788a1f4e8d?w=400", section: "tech" },
//   { id: 2, name: "Sony WH-1000XM5", category: "Électronique", price: 349, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", section: "tech" },
//   { id: 3, name: "Air Fryer XL", category: "Maison", price: 150, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400", section: "home" },
//   { id: 4, name: "Machine à Café", category: "Maison", price: 89, image: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=400", section: "home" },
//   { id: 5, name: "iPhone 15 Pro", category: "Électronique", price: 999, image: "https://images.unsplash.com/photo-1695048133142-1a20484d256e?w=400", section: "tech" },
//   { id: 6, name: "Canapé Scandinave", category: "Mobilier", price: 450, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", section: "home" }
// ];

// const MENU_DATA = [
//   {
//     id: 'trending',
//     title: 'Tendances',
//     items: [
//       { name: 'Meilleures Ventes', link: '#' },
//       { name: 'Nouveautés', link: '#' }
//     ]
//   },
//   {
//     id: 'departments',
//     title: 'Rayons',
//     items: [
//       { name: 'Électronique', hasSubmenu: true, submenu: { title: 'Tech', items: ['Audio', 'PC', 'Phones'] } },
//       { name: 'Maison', hasSubmenu: true, submenu: { title: 'Home', items: ['Cuisine', 'Meubles'] } }
//     ]
//   }
// ];

// // --- COMPOSANTS ---

// const App = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [menuStack, setMenuStack] = useState([{ title: 'Accueil Goobol', items: MENU_DATA }]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
//   const [location, setLocation] = useState("Localisation en cours...");
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isScrolled, setIsScrolled] = useState(false);

//   // IA State
//   const [isAiOpen, setIsAiOpen] = useState(false);
//   const [aiMessage, setAiMessage] = useState("");
//   const [aiChat, setAiChat] = useState([{ role: 'bot', text: 'Bonjour ! Je suis l\'assistant ✨ Goobol AI. Comment puis-je vous aider dans vos achats aujourd\'hui ?' }]);
//   const [isAiLoading, setIsAiLoading] = useState(false);

//   // Gestion du défilement pour effets header
//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Géolocalisation automatique
//   useEffect(() => {
//     if ("geolocation" in navigator) {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           try {
//             const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`);
//             const data = await res.json();
//             const city = data.address.city || data.address.town || data.address.village || "Goma";
//             setLocation(`Livraison à ${city}, RDC`);
//           } catch (e) {
//             setLocation("Goma, Nord-Kivu");
//           }
//         },
//         () => setLocation("Goma, Nord-Kivu")
//       );
//     }
//   }, []);

//   // Recherche en temps réel
//   useEffect(() => {
//     if (searchQuery.trim().length > 1) {
//       const filtered = ALL_PRODUCTS.filter(p => 
//         p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         p.category.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//       setSearchResults(filtered);
//     } else {
//       setSearchResults([]);
//     }
//   }, [searchQuery]);

//   // Carousel Automatique
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, []);

//   // --- FONCTION IA GEMINI ---
//   const askGemini = async (query) => {
//     if (!query.trim()) return;
    
//     setIsAiLoading(true);
//     const newChat = [...aiChat, { role: 'user', text: query }];
//     setAiChat(newChat);
//     setAiMessage("");

//     const systemPrompt = `Tu es l'assistant de shopping intelligent de Goobol.cd, le leader du e-commerce en RDC. 
//     Ton but est d'aider les clients à trouver des produits. Voici notre catalogue actuel: ${JSON.stringify(ALL_PRODUCTS)}. 
//     Réponds de manière amicale, concise et encourage l'achat sur Goobol. Utilise des emojis.`;

//     let retries = 0;
//     const maxRetries = 5;

//     const callApi = async () => {
//       try {
//         const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             contents: [{ parts: [{ text: query }] }],
//             systemInstruction: { parts: [{ text: systemPrompt }] }
//           })
//         });
        
//         if (!response.ok) throw new Error('API error');
        
//         const result = await response.json();
//         const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
//         setAiChat([...newChat, { role: 'bot', text: text || "Désolé, je n'ai pas pu traiter votre demande." }]);
//       } catch (error) {
//         if (retries < maxRetries) {
//           const delay = Math.pow(2, retries) * 1000;
//           retries++;
//           setTimeout(callApi, delay);
//         } else {
//           setAiChat([...newChat, { role: 'bot', text: "Oups ! J'ai un petit problème de connexion. Veuillez réessayer dans un instant." }]);
//         }
//       } finally {
//         setIsAiLoading(false);
//       }
//     };

//     callApi();
//   };

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//     document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
//   };

//   return (
//     <div className="min-h-screen bg-[#f3f4f6] text-[#0f1111] font-sans selection:bg-yellow-200">
      
//       {/* --- WIDGET IA ✨ --- */}
//       <div className={`fixed bottom-6 right-6 z-[2000] flex flex-col items-end gap-4`}>
//         {isAiOpen && (
//           <div className="w-[350px] h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
//             <div className="bg-[#131921] text-white p-4 flex justify-between items-center">
//               <div className="flex items-center gap-2">
//                 <div className="bg-yellow-500 p-1.5 rounded-lg">
//                   <Bot size={20} className="text-black" />
//                 </div>
//                 <span className="font-bold">Assistant ✨ Goobol AI</span>
//               </div>
//               <button onClick={() => setIsAiOpen(false)}><X size={20} /></button>
//             </div>
            
//             <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
//               {aiChat.map((msg, i) => (
//                 <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
//                   <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
//                     msg.role === 'user' 
//                     ? 'bg-yellow-500 text-black font-medium rounded-tr-none shadow-sm' 
//                     : 'bg-white text-gray-800 rounded-tl-none border border-gray-100 shadow-sm'
//                   }`}>
//                     {msg.text}
//                   </div>
//                 </div>
//               ))}
//               {isAiLoading && (
//                 <div className="flex justify-start">
//                   <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
//                     <Loader2 size={16} className="animate-spin text-yellow-600" />
//                     <span className="text-xs text-gray-400">L'IA réfléchit...</span>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="p-3 border-t bg-white">
//               <div className="flex gap-2">
//                 <input 
//                   type="text" 
//                   value={aiMessage}
//                   onChange={(e) => setAiMessage(e.target.value)}
//                   onKeyDown={(e) => e.key === 'Enter' && askGemini(aiMessage)}
//                   placeholder="Posez une question à l'IA..."
//                   className="flex-1 px-4 py-2 bg-gray-100 rounded-xl text-sm outline-none focus:ring-2 ring-yellow-400 transition-all"
//                 />
//                 <button 
//                   onClick={() => askGemini(aiMessage)}
//                   className="bg-yellow-500 p-2.5 rounded-xl hover:bg-yellow-600 transition-colors shadow-lg shadow-yellow-500/20"
//                 >
//                   <Send size={18} className="text-black" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
        
//         <button 
//           onClick={() => setIsAiOpen(!isAiOpen)}
//           className={`group flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-black px-6 py-4 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all ${isAiOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
//         >
//           <Sparkles className="group-hover:animate-pulse" />
//           BESOIN D'AIDE ? ✨
//         </button>
//       </div>

//       {/* OVERLAY MENU */}
//       <div 
//         className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000] transition-opacity duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
//         onClick={toggleMenu}
//       />

//       {/* SIDEBAR DYNAMIQUE */}
//       <div className={`fixed top-0 left-0 h-full w-[320px] bg-white z-[1001] transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) shadow-2xl flex flex-col ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
//         <div className="bg-[#232f3e] text-white p-6 pt-10 relative">
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center gap-3">
//                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 p-0.5">
//                   <div className="w-full h-full rounded-full bg-[#232f3e] flex items-center justify-center">
//                     <User size={24} />
//                   </div>
//                </div>
//                <div>
//                   <p className="text-xs opacity-80 leading-none">Bonjour,</p>
//                   <span className="text-lg font-bold">Mwami</span>
//                </div>
//             </div>
//             <button onClick={toggleMenu} className="hover:rotate-90 transition-transform p-1"><X size={24} /></button>
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto">
//           {menuStack.length > 1 && (
//             <button onClick={() => setMenuStack(menuStack.slice(0, -1))} className="w-full flex items-center gap-3 p-4 bg-gray-50 border-b font-bold hover:bg-gray-100 transition-colors">
//               <ArrowLeft size={18} /> RETOUR
//             </button>
//           )}
//           <div className="p-5">
//             <h3 className="text-gray-400 text-[11px] font-black uppercase tracking-widest mb-4">{menuStack[menuStack.length-1].title}</h3>
//             <ul className="space-y-1">
//               {menuStack[menuStack.length-1].items.map((section, idx) => (
//                 <div key={idx}>
//                   {section.items ? (
//                     <div className="mb-4">
//                       <h4 className="px-3 py-2 text-sm font-bold text-gray-900 uppercase">{section.name || section.title}</h4>
//                       {section.items.map((item, i) => (
//                         <li 
//                           key={i} 
//                           onClick={() => item.hasSubmenu ? setMenuStack([...menuStack, item.submenu]) : toggleMenu()}
//                           className="flex justify-between items-center px-3 py-3 hover:bg-yellow-50 rounded-lg cursor-pointer transition-all group"
//                         >
//                           <span className="text-[15px] group-hover:translate-x-1 transition-transform">{item.name}</span>
//                           {item.hasSubmenu && <ChevronRight size={16} className="text-gray-400" />}
//                         </li>
//                       ))}
//                     </div>
//                   ) : (
//                     <li className="px-3 py-3 hover:bg-yellow-50 rounded-lg cursor-pointer transition-all border-b border-gray-50">{section}</li>
//                   )}
//                 </div>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </div>

//       {/* HEADER PREMIUM */}
//       <header className={`sticky top-0 z-[500] transition-all duration-300 ${isScrolled ? 'shadow-xl' : ''}`}>
//         {/* Top Bar */}
//         <div className="bg-[#131921] text-white px-6 py-2.5 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-6">
//             <button onClick={toggleMenu} className="hover:text-yellow-400 transition-colors">
//               <Menu size={28} />
//             </button>
//             <div className="flex items-baseline group cursor-pointer">
//               <span className="text-2xl font-black tracking-tighter group-hover:scale-105 transition-transform">goobol</span>
//               <span className="text-xs font-black text-yellow-500 ml-0.5">.cd</span>
//             </div>
//             {/* Localisation GPS */}
//             <div className="hidden lg:flex items-center gap-2 px-3 py-1 border border-transparent hover:border-white/30 rounded-sm cursor-pointer transition-all">
//               <MapPin size={18} className="text-yellow-400 animate-bounce" />
//               <div className="text-[12px] leading-tight">
//                 <p className="opacity-70 font-medium">Livrer à</p>
//                 <p className="font-bold truncate max-w-[150px]">{location}</p>
//               </div>
//             </div>
//           </div>

//           {/* Recherche Temps Réel */}
//           <div className="flex-1 max-w-3xl relative group">
//             <div className="flex h-11 bg-white rounded-lg overflow-hidden ring-offset-2 focus-within:ring-2 ring-yellow-400 shadow-inner">
//               <input 
//                 type="text" 
//                 placeholder="Rechercher des produits, marques..." 
//                 className="flex-1 px-5 text-gray-900 text-[15px] outline-none"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//               <button className="bg-[#febd69] px-6 hover:bg-[#f3a847] transition-colors flex items-center justify-center">
//                 <Search size={22} color="#111" strokeWidth={3} />
//               </button>
//             </div>
            
//             {/* Résultats de recherche flottants */}
//             {searchResults.length > 0 && (
//               <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden text-gray-800 z-[600] animate-in fade-in slide-in-from-top-2">
//                 {searchResults.map(res => (
//                   <div key={res.id} className="p-4 hover:bg-yellow-50 cursor-pointer flex items-center gap-4 transition-colors border-b last:border-0">
//                     <img src={res.image} className="w-12 h-12 object-cover rounded-md" />
//                     <div>
//                       <p className="font-bold text-sm">{res.name}</p>
//                       <p className="text-xs text-[#007185]">{res.category} • {res.price}$</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="flex items-center gap-8">
//             <div className="hidden xl:block text-right group cursor-pointer">
//               <p className="text-[11px] opacity-70">Mon compte</p>
//               <div className="flex items-center gap-1 font-bold text-sm">
//                 Compte & Listes <ChevronDown size={14} />
//               </div>
//             </div>
//             <div className="relative cursor-pointer group active:scale-90 transition-transform">
//               <ShoppingBag size={30} strokeWidth={1.5} className="group-hover:text-yellow-400 transition-colors" />
//               <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#131921] shadow-lg">0</span>
//             </div>
//           </div>
//         </div>

//         {/* Navigation Secondaire */}
//         <div className="bg-[#232f3e] text-white px-6 py-2.5 flex items-center gap-6 text-sm font-semibold overflow-x-auto no-scrollbar shadow-inner">
//           <a href="#" className="flex items-center gap-1 text-yellow-400"><Zap size={16} fill="currentColor"/> Ventes Flash</a>
//           {["Tous", "Électronique", "Maison", "Cuisine", "Livres", "Mode", "Jeux Vidéo"].map(cat => (
//             <a key={cat} href="#" className="hover:text-yellow-400 transition-colors whitespace-nowrap border-b-2 border-transparent hover:border-yellow-400 py-0.5">{cat}</a>
//           ))}
//         </div>
//       </header>

//       {/* SECTION HERO (CAROUSEL) */}
//       <section className="relative h-[450px] md:h-[550px] w-full overflow-hidden">
//         {HERO_SLIDES.map((slide, idx) => (
//           <div 
//             key={idx}
//             className={`absolute inset-0 transition-all duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}
//           >
//             <img src={slide.image} className="w-full h-full object-cover" />
//             <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} to-transparent flex flex-col justify-center px-12 md:px-24 text-white`}>
//               <div className={`transition-all duration-700 delay-300 transform ${idx === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
//                 <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-black uppercase mb-4 inline-block">Offre Limitée</span>
//                 <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight drop-shadow-lg">{slide.title}</h1>
//                 <p className="text-xl md:text-2xl font-medium mb-8 opacity-90 italic">{slide.subtitle}</p>
//                 <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-4 rounded-xl font-black shadow-2xl transition-all transform hover:scale-105 active:scale-95 uppercase tracking-widest text-sm">
//                   Acheter Maintenant
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
        
//         {/* Indicateurs de Slide */}
//         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
//           {HERO_SLIDES.map((_, i) => (
//             <button 
//               key={i} 
//               onClick={() => setCurrentSlide(i)}
//               className={`h-2 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-10 bg-yellow-400' : 'w-2 bg-white/40'}`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* MAIN CONTENT */}
//       <main className="relative -mt-20 z-20 w-full px-6 space-y-8">
        
//         {/* GRILLE DE CATÉGORIES ET PUBS */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          
//           {/* Carte Produit Dynamique */}
//           <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow group">
//             <h2 className="text-2xl font-black mb-4 border-l-4 border-yellow-500 pl-4">Électronique</h2>
//             <div className="grid grid-cols-2 gap-4">
//                {ALL_PRODUCTS.filter(p => p.section === 'tech').slice(0, 4).map(p => (
//                  <div key={p.id} className="cursor-pointer" onClick={() => {
//                    setIsAiOpen(true);
//                    askGemini(`Donne-moi une fiche technique détaillée ✨ pour le ${p.name}`);
//                  }}>
//                     <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-2 relative">
//                        <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
//                        <div className="absolute top-2 right-2 bg-white/90 p-1 rounded-full shadow-sm"><Star size={12} className="text-yellow-500 fill-current" /></div>
//                     </div>
//                     <p className="text-xs font-bold truncate">{p.name}</p>
//                     <p className="text-[10px] text-green-600 font-black">{p.price}$</p>
//                     <button className="mt-1 text-[9px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">✨ Détails IA</button>
//                  </div>
//                ))}
//             </div>
//             <button className="mt-6 text-sm font-bold text-[#007185] hover:text-orange-600 transition-colors flex items-center gap-1">Voir tout le catalogue <ChevronRight size={16}/></button>
//           </div>

//           {/* BANNIÈRE PUB 1 */}
//           <div className="bg-gradient-to-br from-indigo-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[300px]">
//             <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
//             <div className="relative z-10">
//               <ShieldCheck className="text-yellow-400 mb-4" size={48} />
//               <h3 className="text-2xl font-black mb-2">Goobol Garantie</h3>
//               <p className="text-sm opacity-80 mb-6">Tous vos achats sont protégés contre les défauts et la livraison non-conforme.</p>
//               <button className="w-full py-3 bg-white text-blue-900 rounded-lg font-black text-xs uppercase tracking-tighter hover:bg-yellow-400 transition-colors">En savoir plus</button>
//             </div>
//           </div>

//           {/* Carte Maison */}
//           <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow">
//             <h2 className="text-2xl font-black mb-4 border-l-4 border-orange-500 pl-4">Maison & Déco</h2>
//             <div className="grid grid-cols-2 gap-4">
//                {ALL_PRODUCTS.filter(p => p.section === 'home').slice(0, 4).map(p => (
//                  <div key={p.id} className="cursor-pointer group" onClick={() => {
//                   setIsAiOpen(true);
//                   askGemini(`Explique-moi pourquoi le produit "${p.name}" est un excellent choix pour ma maison ✨`);
//                 }}>
//                     <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-2">
//                        <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
//                     </div>
//                     <p className="text-xs font-bold truncate">{p.name}</p>
//                     <button className="mt-1 text-[9px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">✨ Pourquoi ce choix ?</button>
//                  </div>
//                ))}
//             </div>
//           </div>

//           {/* BANNIÈRE PUB 2 */}
//           <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col p-6">
//             <h2 className="text-2xl font-black mb-2">Goobol Business</h2>
//             <p className="text-gray-500 text-sm mb-6">Réductions exclusives pour les professionnels de Goma.</p>
//             <div className="flex-1 bg-yellow-50 rounded-xl p-4 border-2 border-dashed border-yellow-200 flex flex-col items-center justify-center text-center">
//               <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4 shadow-lg">
//                 <Zap size={32} />
//               </div>
//               <p className="font-black text-lg">Économisez 15%</p>
//               <p className="text-[10px] uppercase font-bold text-gray-400">Sur votre 1ère commande</p>
//             </div>
//           </div>

//         </div>

//         {/* SECTION ADVERTISING LARGE */}
//         <div className="w-full h-[180px] bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-3xl p-8 flex items-center justify-between overflow-hidden relative shadow-2xl">
//           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
//           <div className="relative z-10">
//             <h2 className="text-3xl md:text-4xl font-black text-white leading-none">LIVRAISON GRATUITE</h2>
//             <p className="text-white/90 text-lg font-bold mt-2 italic">Dès 50$ d'achat partout dans le Nord-Kivu !</p>
//           </div>
//           <button className="relative z-10 bg-white text-orange-600 px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-gray-100 transition-all uppercase text-sm tracking-widest">Profiter maintenant</button>
//         </div>

//       </main>

//       {/* FOOTER PREMIUM */}
//       <footer className="bg-[#232f3e] text-white mt-20 w-full overflow-hidden">
//         <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="w-full py-5 bg-[#37475a] hover:bg-[#485769] transition-all flex flex-col items-center group">
//           <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
//           <span className="text-[11px] font-black uppercase tracking-widest mt-1">Retour en haut</span>
//         </button>

//         <div className="max-w-7xl mx-auto px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-12 border-b border-white/10">
//           <div className="space-y-4">
//             <h4 className="font-black text-sm text-yellow-500 uppercase tracking-widest">Découvrir</h4>
//             {["Qui sommes-nous", "Nos services", "Devenir Partenaire", "Blog Goobol"].map(l => <a key={l} href="#" className="block text-sm opacity-70 hover:opacity-100 hover:translate-x-1 transition-all">{l}</a>)}
//           </div>
//           <div className="space-y-4">
//             <h4 className="font-black text-sm text-yellow-500 uppercase tracking-widest">Paiements</h4>
//             {["M-Pesa", "Airtel Money", "Visa/Mastercard", "Cash à la livraison"].map(l => <a key={l} href="#" className="block text-sm opacity-70 hover:opacity-100 hover:translate-x-1 transition-all">{l}</a>)}
//           </div>
//           <div className="space-y-4">
//             <h4 className="font-black text-sm text-yellow-500 uppercase tracking-widest">Support</h4>
//             {["Centre d'aide", "Suivre un colis", "Retours & Remboursements", "Contactez-nous"].map(l => <a key={l} href="#" className="block text-sm opacity-70 hover:opacity-100 hover:translate-x-1 transition-all">{l}</a>)}
//           </div>
//           <div className="flex flex-col items-start gap-4">
//             <div className="flex items-baseline mb-2">
//               <span className="text-3xl font-black tracking-tighter">goobol</span>
//               <span className="text-sm font-black text-yellow-500">.cd</span>
//             </div>
//             <p className="text-xs opacity-60 leading-relaxed">Le premier site e-commerce de la RDC, fièrement développé à Goma pour l'excellence de notre pays.</p>
//             <div className="flex gap-4 mt-2">
//               <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black cursor-pointer transition-all"><Globe size={20}/></div>
//               <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black cursor-pointer transition-all"><Bell size={20}/></div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-[#131921] py-12 px-6 flex flex-col items-center">
//           <div className="flex flex-wrap justify-center gap-8 text-[11px] font-black text-gray-500 uppercase tracking-widest mb-8">
//             <a href="#" className="hover:text-white transition-colors">Conditions</a>
//             <a href="#" className="hover:text-white transition-colors">Vie Privée</a>
//             <a href="#" className="hover:text-white transition-colors">Accessibilité</a>
//           </div>
//           <p className="text-[10px] text-gray-600 font-medium italic">© 2026 Goobol.cd - Projet Académique ISC Goma - Mwami & Team</p>
//         </div>
//       </footer>

//       {/* STYLES ADDITIONNELS */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap');
        
//         body { font-family: 'Plus Jakarta Sans', sans-serif; }
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
//         @keyframes bounce-slow {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-5px); }
//         }
//         .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }
//       `}} />

//     </div>
//   );
// };

// export default App;














































// import React, { useState, useEffect, useCallback, useRef } from 'react';
// import { 
//   Menu, X, User, ShoppingBag, Search, MapPin, 
//   ChevronDown, ChevronRight, ChevronUp, ArrowLeft, 
//   Globe, Bell, ShieldCheck, Zap, Star, Sparkles, Send, Bot, Loader2,
//   Play, Pause, Volume2, Truck, CreditCard, Heart, ShoppingCart, Briefcase
// } from 'lucide-react';

// // --- CONFIGURATION GEMINI API ---
// const apiKey = ""; 

// // --- DONNÉES ÉTENDUES ---

// const BRANDS = [
//   { name: "SAMSUNG", logo: "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?w=100" },
//   { name: "APPLE", logo: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=100" },
//   { name: "LG", logo: "https://images.unsplash.com/photo-1619118742413-97903828784d?w=100" },
//   { name: "ZARA", logo: "https://images.unsplash.com/photo-1583512676605-934d23a52f41?w=100" }
// ];

// const HERO_SLIDES = [
//   {
//     type: "video",
//     url: "https://assets.mixkit.co/videos/preview/mixkit-shopping-at-a-clothing-store-4433-large.mp4",
//     title: "La Mode à votre porte",
//     subtitle: "Livraison express dans tout Goma",
//     color: "from-blue-900/80"
//   },
//   {
//     type: "image",
//     image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80",
//     title: "Ventes Flash Tech",
//     subtitle: "Jusqu'à -50% sur l'électronique",
//     color: "from-purple-900/80"
//   }
// ];

// const ALL_PRODUCTS = [
//   // TECH / SAMSUNG / APPLE
//   { id: 1, name: "MacBook Pro M3", brand: "Apple", category: "Électronique", price: 1299, image: "https://images.unsplash.com/photo-1517336714460-45788a1f4e8d?w=400", section: "tech" },
//   { id: 2, name: "Sony WH-1000XM5", brand: "Sony", category: "Électronique", price: 349, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", section: "tech" },
//   { id: 5, name: "iPhone 15 Pro", brand: "Apple", category: "Électronique", price: 999, image: "https://images.unsplash.com/photo-1695048133142-1a20484d256e?w=400", section: "tech" },
//   { id: 7, name: "Samsung Galaxy S24", brand: "Samsung", category: "Électronique", price: 850, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", section: "tech" },
  
//   // MAISON / HOME
//   { id: 3, name: "Air Fryer XL", brand: "Philips", category: "Cuisine", price: 150, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400", section: "home" },
//   { id: 4, name: "Machine à Café", brand: "Nespresso", category: "Cuisine", price: 89, image: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=400", section: "home" },
//   { id: 6, name: "Canapé Scandinave", brand: "HomeDesign", category: "Mobilier", price: 450, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", section: "home" },
//   { id: 8, name: "Lampe Minimaliste", brand: "Ikea", category: "Déco", price: 45, image: "https://images.unsplash.com/photo-1507473885765-e6ed657f99ad?w=400", section: "home" },
  
//   // MODE
//   { id: 9, name: "Veste en Cuir", brand: "Zara", category: "Mode", price: 120, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400", section: "fashion" },
//   { id: 10, name: "Sneakers Premium", brand: "Nike", category: "Mode", price: 180, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", section: "fashion" }
// ];

// const MENU_DATA = [
//   {
//     id: 'trending',
//     title: 'Tendances',
//     items: [
//       { name: 'Meilleures Ventes', link: 'home' },
//       { name: 'Nouveautés', link: 'home' },
//       { name: 'Goobol Prime', link: 'prime' }
//     ]
//   },
//   {
//     id: 'departments',
//     title: 'Rayons',
//     items: [
//       { name: 'Électronique', link: 'tech', hasSubmenu: true, submenu: { title: 'Tech & Gadgets', items: ['Audio', 'PC', 'Smartphones', 'Gaming'] } },
//       { name: 'Maison & Cuisine', link: 'home', hasSubmenu: true, submenu: { title: 'Maison', items: ['Électroménager', 'Meubles', 'Jardin'] } },
//       { name: 'Mode & Beauté', link: 'fashion', hasSubmenu: true, submenu: { title: 'Style', items: ['Vêtements', 'Chaussures', 'Parfums'] } }
//     ]
//   },
//   {
//     id: 'partners',
//     title: 'Partenariat',
//     items: [
//       { name: 'Vendre sur Goobol', link: 'sell' },
//       { name: 'Devenir Livreur', link: 'courier' }
//     ]
//   }
// ];

// const App = () => {
//   // Navigation State
//   const [currentPage, setCurrentPage] = useState('home');
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [menuStack, setMenuStack] = useState([{ title: 'Accueil Goobol', items: MENU_DATA }]);
  
//   // Search State
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState([]);
  
//   // Global State
//   const [location, setLocation] = useState("Localisation en cours...");
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [cart, setCart] = useState([]);

//   // IA State
//   const [isAiOpen, setIsAiOpen] = useState(false);
//   const [aiMessage, setAiMessage] = useState("");
//   const [aiChat, setAiChat] = useState([{ role: 'bot', text: 'Bonjour ! Je suis l\'assistant ✨ Goobol AI. Je connais tous nos produits et marques partenaires. Que cherchez-vous ?' }]);
//   const [isAiLoading, setIsAiLoading] = useState(false);

//   // Effects
//   useEffect(() => {
//     const handleScroll = () => setIsScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     if ("geolocation" in navigator) {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           try {
//             const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`);
//             const data = await res.json();
//             const city = data.address.city || data.address.town || "Goma";
//             setLocation(`Livraison à ${city}, RDC`);
//           } catch (e) { setLocation("Goma, Nord-Kivu"); }
//         },
//         () => setLocation("Goma, Nord-Kivu")
//       );
//     }
//   }, []);

//   useEffect(() => {
//     if (searchQuery.trim().length > 0) {
//       const filtered = ALL_PRODUCTS.filter(p => 
//         p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         p.category.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//       setSearchResults(filtered);
//     } else {
//       setSearchResults([]);
//     }
//   }, [searchQuery]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
//     }, 8000);
//     return () => clearInterval(timer);
//   }, []);

//   // API Gemini Integration
//   const askGemini = async (query) => {
//     if (!query.trim()) return;
//     setIsAiLoading(true);
//     const newChat = [...aiChat, { role: 'user', text: query }];
//     setAiChat(newChat);
//     setAiMessage("");

//     const systemPrompt = `Tu es l'expert shopping de Goobol.cd en RDC. Aide le client à choisir parmi ces produits : ${JSON.stringify(ALL_PRODUCTS)}. Sois pro, amical et utilise des emojis. Encourage l'achat local.`;

//     let retries = 0;
//     const callApi = async () => {
//       try {
//         const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             contents: [{ parts: [{ text: query }] }],
//             systemInstruction: { parts: [{ text: systemPrompt }] }
//           })
//         });
//         const result = await response.json();
//         const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
//         setAiChat([...newChat, { role: 'bot', text: text || "Je n'ai pas pu analyser cela. Réessayez ?" }]);
//       } catch (error) {
//         if (retries < 3) { retries++; setTimeout(callApi, 1000); }
//         else { setAiChat([...newChat, { role: 'bot', text: "Erreur de connexion. Vérifiez votre internet." }]); }
//       } finally { setIsAiLoading(false); }
//     };
//     callApi();
//   };

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//     document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
//   };

//   const navigateTo = (page) => {
//     setCurrentPage(page);
//     setIsMenuOpen(false);
//     window.scrollTo(0, 0);
//   };

//   // --- RENDU DES PAGES ---

//   const renderHome = () => (
//     <>
//       {/* HERO SECTION */}
//       <section className="relative h-[450px] md:h-[600px] w-full overflow-hidden bg-black">
//         {HERO_SLIDES.map((slide, idx) => (
//           <div 
//             key={idx}
//             className={`absolute inset-0 transition-all duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
//           >
//             {slide.type === 'video' ? (
//               <video autoPlay muted loop className="w-full h-full object-cover opacity-60">
//                 <source src={slide.url} type="video/mp4" />
//               </video>
//             ) : (
//               <img src={slide.image} className="w-full h-full object-cover opacity-60" />
//             )}
//             <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} to-transparent flex flex-col justify-center px-6 md:px-24 text-white`}>
//               <div className="max-w-2xl">
//                 <span className="bg-yellow-500 text-black px-4 py-1 rounded-full text-xs font-black uppercase mb-6 inline-block tracking-tighter">EXCLUSIVITÉ RDC</span>
//                 <h1 className="text-5xl md:text-8xl font-black mb-6 leading-[0.9]">{slide.title}</h1>
//                 <p className="text-xl md:text-2xl font-light mb-10 opacity-90">{slide.subtitle}</p>
//                 <div className="flex gap-4">
//                   <button onClick={() => navigateTo('tech')} className="bg-white text-black px-8 py-4 rounded-xl font-black hover:bg-yellow-400 transition-all flex items-center gap-2">
//                     DÉCOUVRIR <ChevronRight size={20}/>
//                   </button>
//                   <button className="border-2 border-white/30 backdrop-blur-md px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all">
//                     PRODUITS LOCAUX
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
//           {HERO_SLIDES.map((_, i) => (
//             <button key={i} onClick={() => setCurrentSlide(i)} className={`h-1.5 transition-all duration-500 ${i === currentSlide ? 'w-12 bg-yellow-400' : 'w-4 bg-white/30'}`} />
//           ))}
//         </div>
//       </section>

//       {/* GRID CONTENT */}
//       <main className="relative -mt-16 z-20 px-4 md:px-8 space-y-12 pb-20">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
//           {/* Card: Tech */}
//           <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 flex flex-col h-full">
//             <h2 className="text-2xl font-black mb-6 flex items-center justify-between">
//               High-Tech <Zap size={20} className="text-yellow-500" />
//             </h2>
//             <div className="grid grid-cols-2 gap-3 flex-1">
//               {ALL_PRODUCTS.filter(p => p.section === 'tech').slice(0, 4).map(p => (
//                 <div key={p.id} className="group cursor-pointer" onClick={() => navigateTo('tech')}>
//                   <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-2">
//                     <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
//                   </div>
//                   <p className="text-[10px] font-bold text-gray-500 uppercase">{p.brand}</p>
//                   <p className="text-xs font-black truncate">{p.name}</p>
//                 </div>
//               ))}
//             </div>
//             <button onClick={() => navigateTo('tech')} className="mt-6 text-sm font-bold text-blue-600 flex items-center gap-1 hover:gap-3 transition-all">Voir plus <ChevronRight size={16}/></button>
//           </div>

//           {/* Card: Promo Video/Image */}
//           <div className="lg:col-span-2 bg-gradient-to-br from-indigo-900 to-black rounded-3xl overflow-hidden relative group p-8 flex flex-col justify-end text-white">
//             <div className="absolute inset-0">
//                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200" className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" />
//             </div>
//             <div className="relative z-10">
//               <span className="bg-red-600 px-3 py-1 rounded-lg text-[10px] font-black mb-4 inline-block animate-pulse">LIVE NOW</span>
//               <h3 className="text-4xl font-black mb-2 leading-none">MODE CONGO <br/>SUMMER 2026</h3>
//               <p className="opacity-70 mb-6 max-w-md">Découvrez les marques qui font bouger Kinshasa et Goma. Qualité premium garantie.</p>
//               <button onClick={() => navigateTo('fashion')} className="bg-yellow-500 text-black px-8 py-3 rounded-xl font-black text-sm hover:scale-105 transition-transform shadow-lg shadow-yellow-500/20">VOIR LA COLLECTION</button>
//             </div>
//           </div>

//           {/* Card: Business */}
//           <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 flex flex-col">
//             <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
//               <Briefcase size={24} className="text-blue-600" /> Pro
//             </h2>
//             <div className="flex-1 space-y-4">
//               <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
//                 <p className="text-xs font-black text-blue-600 mb-1 uppercase tracking-widest">Compte Business</p>
//                 <p className="text-sm font-medium text-gray-700">Prix HT et facturation simplifiée pour les entreprises.</p>
//               </div>
//               <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400" className="w-full h-32 object-cover rounded-2xl" />
//             </div>
//             <button onClick={() => navigateTo('sell')} className="mt-6 w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-xs hover:bg-blue-600 transition-colors">CRÉER UN COMPTE PRO</button>
//           </div>
//         </div>

//         {/* BRANDS SECTION */}
//         <div className="py-10 border-y border-gray-200">
//            <p className="text-center text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Nos Marques Partenaires</p>
//            <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 transition-all">
//              {BRANDS.map(b => (
//                <div key={b.name} className="flex flex-col items-center gap-2">
//                  <img src={b.logo} className="h-8 object-contain" alt={b.name} />
//                  <span className="text-[10px] font-black">{b.name}</span>
//                </div>
//              ))}
//            </div>
//         </div>
//       </main>
//     </>
//   );

//   const renderCategory = (type) => {
//     const products = ALL_PRODUCTS.filter(p => p.section === type);
//     return (
//       <div className="min-h-screen pt-10 px-4 md:px-12 bg-white">
//         <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-black mb-8">
//           <ArrowLeft size={16}/> Retour à l'accueil
//         </button>
//         <h1 className="text-5xl font-black mb-4 capitalize">{type} <span className="text-yellow-500">.</span></h1>
//         <p className="text-gray-500 mb-12">Découvrez notre sélection exclusive de produits {type} livrables aujourd'hui.</p>
        
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pb-20">
//           {products.map(p => (
//             <div key={p.id} className="group flex flex-col">
//               <div className="relative aspect-[4/5] bg-gray-100 rounded-[2.5rem] overflow-hidden mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
//                 <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
//                 <button className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
//                   <Heart size={20} />
//                 </button>
//                 <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
//                    <button className="w-full py-4 bg-black text-white rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-2xl">
//                      <ShoppingCart size={16}/> AJOUTER
//                    </button>
//                 </div>
//               </div>
//               <h3 className="font-black text-lg">{p.name}</h3>
//               <p className="text-gray-400 text-sm mb-2">{p.brand} • {p.category}</p>
//               <p className="text-2xl font-black text-yellow-600">{p.price}$</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   };

//   const renderCurrentPage = () => {
//     switch(currentPage) {
//       case 'tech': return renderCategory('tech');
//       case 'home': return renderHome();
//       case 'fashion': return renderCategory('fashion');
//       case 'sell': return (
//         <div className="p-20 text-center">
//           <h1 className="text-4xl font-black mb-4">Vendre sur Goobol</h1>
//           <p className="text-gray-600 mb-8">Rejoignez l'écosystème commercial le plus dynamique de Goma.</p>
//           <button onClick={() => setCurrentPage('home')} className="bg-black text-white px-8 py-4 rounded-xl">C'est parti</button>
//         </div>
//       );
//       default: return renderHome();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#f3f4f6] text-[#0f1111] font-sans selection:bg-yellow-200">
      
//       {/* --- WIDGET IA ✨ --- */}
//       <div className={`fixed bottom-6 right-6 z-[2000] flex flex-col items-end gap-4`}>
//         {isAiOpen && (
//           <div className="w-[350px] h-[550px] bg-white rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] border border-gray-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
//             <div className="bg-gray-900 text-white p-6 flex justify-between items-center">
//               <div className="flex items-center gap-3">
//                 <div className="bg-yellow-500 p-2 rounded-xl">
//                   <Bot size={24} className="text-black" />
//                 </div>
//                 <div>
//                   <p className="text-[10px] opacity-60 font-black uppercase tracking-widest">Assistant Expert</p>
//                   <p className="font-bold text-sm">Goobol AI ✨</p>
//                 </div>
//               </div>
//               <button onClick={() => setIsAiOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors"><X size={20} /></button>
//             </div>
            
//             <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
//               {aiChat.map((msg, i) => (
//                 <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
//                   <div className={`max-w-[85%] p-4 rounded-3xl text-sm leading-relaxed ${
//                     msg.role === 'user' 
//                     ? 'bg-yellow-500 text-black font-bold rounded-tr-none shadow-md' 
//                     : 'bg-white text-gray-800 rounded-tl-none border border-gray-200 shadow-sm'
//                   }`}>
//                     {msg.text}
//                   </div>
//                 </div>
//               ))}
//               {isAiLoading && (
//                 <div className="flex justify-start animate-pulse">
//                   <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-3">
//                     <Loader2 size={16} className="animate-spin text-yellow-600" />
//                     <span className="text-xs font-bold text-gray-400">L'IA prépare une réponse...</span>
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="p-4 border-t bg-white">
//               <div className="flex gap-2 bg-gray-100 p-2 rounded-2xl items-center focus-within:ring-2 ring-yellow-400 transition-all">
//                 <input 
//                   type="text" 
//                   value={aiMessage}
//                   onChange={(e) => setAiMessage(e.target.value)}
//                   onKeyDown={(e) => e.key === 'Enter' && askGemini(aiMessage)}
//                   placeholder="Posez une question sur un produit..."
//                   className="flex-1 bg-transparent px-4 py-2 text-sm outline-none font-medium"
//                 />
//                 <button 
//                   onClick={() => askGemini(aiMessage)}
//                   className="bg-yellow-500 p-3 rounded-xl hover:bg-yellow-600 transition-colors shadow-lg"
//                 >
//                   <Send size={18} className="text-black" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
        
//         <button 
//           onClick={() => setIsAiOpen(!isAiOpen)}
//           className={`group flex items-center gap-3 bg-black text-white font-black px-8 py-5 rounded-[2rem] shadow-2xl hover:scale-105 active:scale-95 transition-all ${isAiOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100 border-4 border-yellow-500'}`}
//         >
//           <Sparkles className="text-yellow-500 animate-pulse" />
//           BESOIN D'UN CONSEIL ?
//         </button>
//       </div>

//       {/* OVERLAY MENU */}
//       <div 
//         className={`fixed inset-0 bg-black/80 backdrop-blur-md z-[1000] transition-opacity duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
//         onClick={toggleMenu}
//       />

//       {/* SIDEBAR PROFESSIONNELLE */}
//       <div className={`fixed top-0 left-0 h-full w-[350px] bg-white z-[1001] transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) shadow-[30px_0_60px_-15px_rgba(0,0,0,0.3)] flex flex-col ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
//         <div className="bg-gray-900 text-white p-8 pt-12 relative overflow-hidden">
//           <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full -mr-16 -mt-16 blur-2xl" />
//           <div className="flex items-center justify-between relative z-10">
//             <div className="flex items-center gap-4">
//                <div className="w-14 h-14 rounded-2xl bg-yellow-500 flex items-center justify-center shadow-lg">
//                   <User size={28} className="text-black" />
//                </div>
//                <div>
//                   <p className="text-xs font-black text-yellow-500 uppercase tracking-widest">Compte Client</p>
//                   <span className="text-xl font-black">Mon Compte</span>
//                </div>
//             </div>
//             <button onClick={toggleMenu} className="hover:rotate-90 transition-transform bg-white/10 p-2 rounded-xl"><X size={24} /></button>
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto no-scrollbar">
//           {menuStack.length > 1 && (
//             <button onClick={() => setMenuStack(menuStack.slice(0, -1))} className="w-full flex items-center gap-3 px-8 py-5 bg-gray-50 border-b font-black text-xs hover:bg-gray-100 transition-colors tracking-widest uppercase">
//               <ArrowLeft size={16} /> Retour
//             </button>
//           )}
//           <div className="p-8">
//             <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8">{menuStack[menuStack.length-1].title}</h3>
//             <ul className="space-y-2">
//               {menuStack[menuStack.length-1].items.map((section, idx) => (
//                 <div key={idx}>
//                   {section.items ? (
//                     <div className="mb-8">
//                       <h4 className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">{section.name || section.title}</h4>
//                       {section.items.map((item, i) => (
//                         <li 
//                           key={i} 
//                           onClick={() => {
//                             if(item.hasSubmenu) setMenuStack([...menuStack, item.submenu]);
//                             else if(item.link) navigateTo(item.link);
//                           }}
//                           className="flex justify-between items-center px-4 py-4 hover:bg-gray-50 rounded-2xl cursor-pointer transition-all group"
//                         >
//                           <span className="text-[15px] font-bold text-gray-800 group-hover:translate-x-2 transition-transform">{item.name}</span>
//                           {item.hasSubmenu && <ChevronRight size={18} className="text-gray-300 group-hover:text-yellow-500 transition-colors" />}
//                         </li>
//                       ))}
//                     </div>
//                   ) : (
//                     <li 
//                       onClick={() => navigateTo('home')}
//                       className="px-4 py-4 font-bold text-gray-800 hover:bg-yellow-50 rounded-2xl cursor-pointer transition-all border-b border-gray-50 last:border-0"
//                     >
//                       {section}
//                     </li>
//                   )}
//                 </div>
//               ))}
//             </ul>
//           </div>
//         </div>
//         <div className="p-8 border-t bg-gray-50">
//            <button className="w-full py-4 bg-yellow-500 text-black rounded-2xl font-black text-sm shadow-xl shadow-yellow-500/10">DÉCONNEXION</button>
//         </div>
//       </div>

//       {/* HEADER PREMIUM */}
//       <header className={`sticky top-0 z-[500] transition-all duration-500 ${isScrolled ? 'translate-y-0' : ''}`}>
//         {/* Top Bar Navigation */}
//         <div className="bg-gray-900 text-white px-4 md:px-8 py-3 flex items-center justify-between gap-6 border-b border-white/5">
//           <div className="flex items-center gap-8">
//             <button onClick={toggleMenu} className="hover:text-yellow-400 transition-all flex items-center gap-2 group">
//               <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-all">
//                 <Menu size={24} />
//               </div>
//               <span className="text-xs font-black tracking-widest hidden md:inline">MENU</span>
//             </button>
//             <div onClick={() => navigateTo('home')} className="flex items-baseline group cursor-pointer select-none">
//               <span className="text-3xl font-black tracking-tighter group-hover:scale-105 transition-transform duration-500">goobol</span>
//               <span className="text-sm font-black text-yellow-500 ml-1">.cd</span>
//             </div>
            
//             {/* GPS Localisation */}
//             <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/10 hover:border-yellow-400/50 cursor-pointer transition-all">
//               <MapPin size={18} className="text-yellow-500" />
//               <div className="text-[11px] leading-tight">
//                 <p className="opacity-50 font-black">LIVRAISON À</p>
//                 <p className="font-bold truncate max-w-[120px] text-yellow-400">{location}</p>
//               </div>
//             </div>
//           </div>

//           {/* Recherche Temps Réel */}
//           <div className="flex-1 max-w-2xl relative">
//             <div className="flex h-12 bg-white rounded-2xl overflow-hidden shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] transition-all focus-within:ring-4 ring-yellow-400/30">
//               <div className="flex items-center px-4 text-gray-400">
//                 <Search size={20} />
//               </div>
//               <input 
//                 type="text" 
//                 placeholder="Chercher une marque, un produit (ex: iPhone, Samsung...)" 
//                 className="flex-1 px-2 text-gray-900 text-sm font-semibold outline-none placeholder:text-gray-400 placeholder:font-normal"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//               <button className="bg-yellow-500 px-8 hover:bg-yellow-400 transition-colors flex items-center justify-center font-black text-black text-xs uppercase tracking-widest">
//                 Rechercher
//               </button>
//             </div>
            
//             {/* Résultats de recherche */}
//             {searchResults.length > 0 && (
//               <div className="absolute top-[calc(100%+12px)] left-0 w-full bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-gray-100 overflow-hidden text-gray-800 z-[600] animate-in fade-in slide-in-from-top-4 duration-300">
//                 <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
//                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{searchResults.length} Résultats trouvés</span>
//                    <button onClick={() => setSearchQuery("")} className="text-xs font-bold text-red-500">Effacer</button>
//                 </div>
//                 <div className="max-h-[400px] overflow-y-auto">
//                   {searchResults.map(res => (
//                     <div 
//                       key={res.id} 
//                       onClick={() => { navigateTo(res.section); setSearchQuery(""); }}
//                       className="p-4 hover:bg-yellow-50 cursor-pointer flex items-center gap-5 transition-all border-b border-gray-50 last:border-0 group"
//                     >
//                       <div className="w-14 h-14 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
//                          <img src={res.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
//                       </div>
//                       <div className="flex-1">
//                         <p className="text-[10px] font-black text-yellow-600 uppercase mb-0.5">{res.brand}</p>
//                         <p className="font-bold text-sm text-gray-900">{res.name}</p>
//                         <p className="text-[11px] text-gray-400">{res.category}</p>
//                       </div>
//                       <div className="text-right">
//                         <p className="font-black text-lg text-gray-900">{res.price}$</p>
//                         <button className="text-[9px] font-black bg-black text-white px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">DÉTAILS</button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="flex items-center gap-6">
//             <div className="hidden xl:flex flex-col items-end group cursor-pointer">
//               <p className="text-[10px] font-black opacity-50 uppercase tracking-widest">Mon Espace</p>
//               <div className="flex items-center gap-1 font-bold text-sm group-hover:text-yellow-400 transition-colors">
//                 Mwami <ChevronDown size={14} />
//               </div>
//             </div>
//             <div className="relative cursor-pointer group active:scale-90 transition-all">
//               <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-yellow-500 transition-all border border-white/10 group-hover:border-yellow-500">
//                 <ShoppingBag size={24} className="group-hover:text-black transition-colors" />
//               </div>
//               <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-[10px] font-black w-5 h-5 rounded-lg flex items-center justify-center border-2 border-gray-900 shadow-xl">0</span>
//             </div>
//           </div>
//         </div>

//         {/* Navigation Secondaire - Catégories */}
//         <div className="bg-gray-800 text-white px-4 md:px-8 py-3 flex items-center gap-8 text-[11px] font-black uppercase tracking-widest overflow-x-auto no-scrollbar shadow-xl">
//           <a onClick={() => navigateTo('home')} className="flex items-center gap-2 text-yellow-400 cursor-pointer shrink-0"><Zap size={16} fill="currentColor"/> Ventes Flash</a>
//           <div className="w-px h-4 bg-white/10 shrink-0" />
//           {["Électronique", "Maison", "Cuisine", "Livres", "Mode", "Jeux Vidéo", "Épicerie"].map(cat => (
//             <a 
//               key={cat} 
//               onClick={() => navigateTo(cat === 'Électronique' ? 'tech' : cat === 'Mode' ? 'fashion' : 'home')} 
//               className="hover:text-yellow-500 transition-colors whitespace-nowrap cursor-pointer opacity-70 hover:opacity-100"
//             >
//               {cat}
//             </a>
//           ))}
//           <a onClick={() => navigateTo('sell')} className="ml-auto text-yellow-500 hover:underline cursor-pointer shrink-0">Vendre sur Goobol +</a>
//         </div>
//       </header>

//       {/* RENDER DYNAMIC PAGE */}
//       <div className="animate-in fade-in duration-700">
//         {renderCurrentPage()}
//       </div>

//       {/* FOOTER PREMIUM */}
//       <footer className="bg-gray-900 text-white mt-20 w-full">
//         <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="w-full py-6 bg-gray-800 hover:bg-gray-700 transition-all flex flex-col items-center group">
//           <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform text-yellow-500" />
//           <span className="text-[10px] font-black uppercase tracking-[0.3em] mt-2">Retour au sommet</span>
//         </button>

//         <div className="max-w-7xl mx-auto px-8 md:px-12 py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
//           <div className="space-y-6">
//             <div className="flex items-baseline mb-4">
//               <span className="text-4xl font-black tracking-tighter">goobol</span>
//               <span className="text-base font-black text-yellow-500">.cd</span>
//             </div>
//             <p className="text-sm opacity-50 leading-relaxed font-medium">
//               Plateforme e-commerce numéro 1 en RDC. Fondée à Goma par ISC Goma pour révolutionner le commerce numérique en Afrique centrale.
//             </p>
//             <div className="flex gap-3">
//               {[Globe, Bell, ShieldCheck, Star].map((Icon, i) => (
//                 <div key={i} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black cursor-pointer transition-all">
//                   <Icon size={20}/>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="space-y-6">
//             <h4 className="font-black text-xs text-yellow-500 uppercase tracking-[0.2em]">Entreprise</h4>
//             <div className="flex flex-col gap-4">
//                {["À propos", "Carrières", "Partenaires", "Presse", "Blog"].map(l => (
//                  <a key={l} onClick={() => navigateTo('home')} className="text-sm opacity-50 hover:opacity-100 hover:translate-x-2 transition-all cursor-pointer font-bold">{l}</a>
//                ))}
//             </div>
//           </div>

//           <div className="space-y-6">
//             <h4 className="font-black text-xs text-yellow-500 uppercase tracking-[0.2em]">Services</h4>
//             <div className="flex flex-col gap-4">
//                {["Vendre sur Goobol", "Goobol Business", "Logistique Goma", "Publicité", "Espace Partenaire"].map(l => (
//                  <a key={l} onClick={() => navigateTo('sell')} className="text-sm opacity-50 hover:opacity-100 hover:translate-x-2 transition-all cursor-pointer font-bold">{l}</a>
//                ))}
//             </div>
//           </div>

//           <div className="space-y-6">
//             <h4 className="font-black text-xs text-yellow-500 uppercase tracking-[0.2em]">Contact & Aide</h4>
//             <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10">
//                <p className="text-sm font-bold mb-4">Besoin d'aide immédiate ?</p>
//                <button onClick={() => setIsAiOpen(true)} className="w-full py-4 bg-yellow-500 text-black rounded-2xl font-black text-xs uppercase mb-4 flex items-center justify-center gap-2">
//                  <Bot size={16}/> Chat avec Goobol AI
//                </button>
//                <div className="space-y-2 opacity-50 text-[11px] font-bold">
//                  <p className="flex items-center gap-2"><MapPin size={12}/> Av. de la Paix, Goma, RDC</p>
//                  <p className="flex items-center gap-2"><ShieldCheck size={12}/> Paiements 100% sécurisés</p>
//                </div>
//             </div>
//           </div>
//         </div>

//         <div className="bg-black py-12 px-8 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/5">
//           <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black text-gray-500 uppercase tracking-widest">
//             <a href="#" className="hover:text-white transition-colors">Conditions Générales</a>
//             <a href="#" className="hover:text-white transition-colors">Données Privées</a>
//             <a href="#" className="hover:text-white transition-colors">Cookies</a>
//           </div>
//           <div className="flex items-center gap-6">
//              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all cursor-pointer" alt="Paypal" />
//              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all cursor-pointer" alt="Visa" />
//           </div>
//           <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">© 2026 Goobol.cd - ISC GOMA - Projet Mwami</p>
//         </div>
//       </footer>

//       {/* STYLES ADDITIONNELS */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap');
        
//         body { 
//           font-family: 'Plus Jakarta Sans', sans-serif; 
//           scroll-behavior: smooth;
//         }
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
//         input::placeholder { color: #9ca3af; font-weight: normal; }

//         @keyframes float {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-10px); }
//         }
//         .animate-float { animation: float 6s infinite ease-in-out; }
//       `}} />

//     </div>
//   );
// };

// export default App;