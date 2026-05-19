import React from 'react';

export default function index_3() {
  return (
    <div>
      {/* Tout ton code HTML/Amazon ici */}
      <h1>Page index 3</h1>
    </div>
  );
}



// import React, { useState, useMemo, useEffect } from 'react';
// import { 
//   ChevronRight, 
//   ChevronLeft,
//   Star, 
//   Plus, 
//   Minus,
//   Search, 
//   MapPin, 
//   ShoppingCart, 
//   Menu,
//   ChevronDown,
//   Globe,
//   X,
//   User,
//   Check,
//   Trash2,
//   Package
// } from 'lucide-react';

// // --- BASE DE DONNÉES ÉTENDUE ---
// const INITIAL_PRODUCTS = [
//   { id: 1, name: "Calendrier Skylight : Calendrier mural numérique de 15 pouces, écran tactile", price: 249.99, oldPrice: 319.99, discount: 22, category: "Appareils et accessoires", brand: "Skylight", rating: 5, reviews: 1425, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=400&q=80", tag: "Offre à durée limitée", prime: true },
//   { id: 2, name: "Masque hydratant Bio-Collagen Real Deep de BIODANCE - Pack de 4", price: 15.20, oldPrice: 19.00, discount: 20, category: "Beauté", brand: "BIODANCE", rating: 4, reviews: 8930, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80", tag: "Offre à durée limitée", prime: true },
//   { id: 3, name: "Skylight Frame: 10 inch WiFi Digital Picture Frame", price: 119.99, oldPrice: 139.99, discount: 14, category: "Appareils et accessoires", brand: "Skylight", rating: 5, reviews: 12450, image: "https://images.unsplash.com/photo-1526170315876-3d8c4fcc7b74?auto=format&fit=crop&w=400&q=80", tag: "Offre à durée limitée", prime: false },
//   { id: 4, name: "Tuyau d'arrosage extensible Flexi Hose avec buse à 8 fonctions", price: 42.49, oldPrice: 59.99, discount: 29, category: "Maison et Jardin", brand: "Flexi Hose", rating: 4, reviews: 5320, image: "https://images.unsplash.com/photo-1416879598555-220b8f60fbd8?auto=format&fit=crop&w=400&q=80", tag: "Offre à durée limitée", prime: true },
//   { id: 5, name: "Disques toniques Medicube Deep Vita C pour le visage", price: 14.90, oldPrice: 32.00, discount: 53, category: "Beauté", brand: "Medicube", rating: 4, reviews: 2150, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80", tag: "Offre à durée limitée", prime: true },
//   { id: 6, name: "Bissell Little Green Nettoyeur de tapis polyvalent", price: 98.50, oldPrice: 123.59, discount: 20, category: "Appareils électroménagers", brand: "Bissell", rating: 5, reviews: 45000, image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80", tag: "Meilleure vente", prime: true },
//   { id: 7, name: "Philips Sonicare 4100 Brosse à dents électrique", price: 39.99, oldPrice: 49.99, discount: 20, category: "Beauté", brand: "Philips", rating: 4, reviews: 18000, image: "https://images.unsplash.com/photo-1559523161-0fc0d6b3865b?auto=format&fit=crop&w=400&q=80", tag: "Choix d'Amazon", prime: true },
//   { id: 8, name: "Friteuse à air Cosori Pro II 5.8-Quart", price: 99.99, oldPrice: 129.99, discount: 23, category: "Appareils électroménagers", brand: "Cosori", rating: 5, reviews: 32000, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80", tag: "Offre éclair", prime: true },
//   { id: 9, name: "Amazon Basics - Câble HDMI 2.0 Haut Débit, 1.8m", price: 7.99, oldPrice: 9.99, discount: 20, category: "Appareils et accessoires", brand: "Amazon Basics", rating: 4, reviews: 89000, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80", tag: "Meilleure vente", prime: true },
//   { id: 10, name: "Nutramax Laboratories Santé Articulaire pour Chiens", price: 62.69, oldPrice: 65.99, discount: 5, category: "Animalerie", brand: "Nutramax", rating: 5, reviews: 978, image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80", tag: "Économisez en vous abonnant", prime: true }
// ];

// const DEPARTMENTS = ["Tous", "Appareils et accessoires", "Appareils électroménagers", "Arts, artisanat et couture", "Beauté", "Maison et Jardin", "Animalerie", "Informatique", "Livres", "Mode"];
// const BRANDS = Array.from(new Set(INITIAL_PRODUCTS.map(p => p.brand))).sort();
// const QUICK_FILTERS = ["Offres éclair", "Les produits préférés des clients", "Sortie", "Prix le plus bas depuis 365 jours", "Marques haut de gamme", "Vente finale", "Beauté"];

// // Images pour le carrousel
// const HERO_IMAGES = [
//   "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1500&q=80", // Tech/Gaming
//   "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1500&q=80", // Cadeaux/Mères
//   "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=1500&q=80"  // Mode/Lifestyle
// ];

// const App = () => {
//   // --- ÉTATS GLOBAUX ---
//   const [currentPage, setCurrentPage] = useState('home'); // 'home', 'cart', 'orders'
//   const [cart, setCart] = useState([]);
  
//   // Filtres
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedDept, setSelectedDept] = useState("Tous");
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [minRating, setMinRating] = useState(0);
//   const [activeQuickFilter, setActiveQuickFilter] = useState(null);
  
//   // Menus et UI
//   const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
//   const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
//   const [isSidebarMenuOpen, setIsSidebarMenuOpen] = useState(false);
//   const [toastMessage, setToastMessage] = useState(null);

//   // Pagination filtres latéraux
//   const [showAllDepts, setShowAllDepts] = useState(false);
//   const [showAllBrands, setShowAllBrands] = useState(false);

//   // Carrousel
//   const [currentSlide, setCurrentSlide] = useState(0);

//   // --- EFFETS ---
//   useEffect(() => {
//     // Défilement automatique du carrousel uniquement sur l'accueil
//     if (currentPage !== 'home') return;
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [currentPage]);

//   // --- LOGIQUE FILTRES ---
//   const filteredProducts = useMemo(() => {
//     return INITIAL_PRODUCTS.filter(product => {
//       const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
//       const matchDept = selectedDept === "Tous" || product.category === selectedDept;
//       const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
//       const matchRating = product.rating >= minRating;

//       let matchQuick = true;
//       if (activeQuickFilter) {
//         if (activeQuickFilter === "Offres éclair") matchQuick = product.tag.includes("Offre");
//         if (activeQuickFilter === "Beauté") matchQuick = product.category === "Beauté";
//         if (activeQuickFilter === "Les produits préférés des clients") matchQuick = product.rating === 5;
//         if (activeQuickFilter === "Prix le plus bas depuis 365 jours") matchQuick = product.discount > 30;
//       }

//       return matchSearch && matchDept && matchBrand && matchRating && matchQuick;
//     });
//   }, [searchQuery, selectedDept, selectedBrands, minRating, activeQuickFilter]);

//   // --- HANDLERS PANIER & NAVIGATION ---
//   const toggleBrand = (brand) => {
//     setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
//   };

//   const addToCart = (product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id);
//       if (existing) {
//         return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
//       }
//       return [...prev, { ...product, qty: 1 }];
//     });
//     showToast(`${product.name.substring(0, 30)}... ajouté au panier !`);
//   };

//   const updateCartQty = (id, newQty) => {
//     if (newQty < 1) {
//       setCart(prev => prev.filter(item => item.id !== id));
//       return;
//     }
//     setCart(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
//   };

//   const removeFromCart = (id) => {
//     setCart(prev => prev.filter(item => item.id !== id));
//   };

//   const showToast = (msg) => {
//     setToastMessage(msg);
//     setTimeout(() => setToastMessage(null), 3000);
//   };

//   const navigateTo = (page) => {
//     setCurrentPage(page);
//     window.scrollTo(0, 0);
//   };

//   // --- COMPOSANTS DE VUES (VIEWS) ---

//   const CartView = () => {
//     const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
//     const count = cart.reduce((acc, item) => acc + item.qty, 0);

//     return (
//       <div className="max-w-[1500px] mx-auto p-6 flex flex-col lg:flex-row gap-6 bg-[#eaeded] min-h-[600px]">
//         <div className="w-full lg:w-3/4 bg-white p-6 shadow-sm rounded-sm">
//           <h1 className="text-3xl font-normal mb-2 border-b pb-2">Votre panier</h1>
//           {cart.length === 0 ? (
//             <div className="py-10 text-center">
//               <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
//               <p className="text-xl">Votre panier Amazon est vide.</p>
//               <button onClick={() => navigateTo('home')} className="mt-4 text-[#007185] hover:text-[#c45500] hover:underline">Continuez vos achats</button>
//             </div>
//           ) : (
//             <div className="flex flex-col gap-6">
//               {cart.map(item => (
//                 <div key={item.id} className="flex gap-4 border-b pb-6 pt-4">
//                   <img src={item.image} alt={item.name} className="w-40 h-40 object-contain cursor-pointer" />
//                   <div className="flex-grow">
//                     <div className="flex justify-between">
//                       <h3 className="text-lg font-medium text-[#0F1111] hover:text-[#c45500] cursor-pointer line-clamp-2">{item.name}</h3>
//                       <span className="text-xl font-bold">{item.price}$</span>
//                     </div>
//                     <p className="text-green-700 text-sm mt-1">En stock</p>
//                     <p className="text-xs text-gray-500 mt-1 flex items-center"><Check size={12} className="text-orange-500 mr-1"/> Éligible à la livraison GRATUITE</p>
                    
//                     <div className="flex items-center gap-4 mt-4">
//                       <div className="flex items-center bg-gray-100 rounded border shadow-sm">
//                         <button onClick={() => updateCartQty(item.id, item.qty - 1)} className="p-1.5 hover:bg-gray-200"><Minus size={16}/></button>
//                         <span className="px-4 bg-white border-x font-medium">{item.qty}</span>
//                         <button onClick={() => updateCartQty(item.id, item.qty + 1)} className="p-1.5 hover:bg-gray-200"><Plus size={16}/></button>
//                       </div>
//                       <button onClick={() => removeFromCart(item.id)} className="text-sm text-[#007185] hover:underline border-l pl-4">Supprimer</button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               <div className="text-right text-lg pt-2">
//                 Sous-total ({count} articles) : <span className="font-bold">{total.toFixed(2)} $</span>
//               </div>
//             </div>
//           )}
//         </div>

//         {cart.length > 0 && (
//           <div className="w-full lg:w-1/4 bg-white p-6 shadow-sm rounded-sm h-fit">
//             <div className="flex items-start gap-2 mb-4 text-green-700">
//               <Check size={20} className="mt-0.5" />
//               <span className="text-sm">Votre commande est éligible à la livraison standard GRATUITE en République Démocratique du Congo.</span>
//             </div>
//             <p className="text-xl mb-4">Sous-total : <span className="font-bold">{total.toFixed(2)} $</span></p>
//             <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] py-2 rounded-lg font-medium shadow-sm transition-colors border border-[#fcd200]">
//               Passer la commande
//             </button>
//           </div>
//         )}
//       </div>
//     );
//   };

//   const OrdersView = () => (
//     <div className="max-w-[1000px] mx-auto p-6 bg-white min-h-[600px] mt-6 rounded shadow-sm">
//       <div className="flex items-center gap-2 mb-6 border-b pb-4">
//         <Package size={32} className="text-[#007185]" />
//         <h1 className="text-3xl font-normal">Vos Commandes</h1>
//       </div>
//       <div className="flex gap-4 border-b text-sm font-medium">
//         <button className="text-[#e47911] border-b-2 border-[#e47911] pb-2 px-2">Commandes</button>
//         <button className="text-[#007185] hover:text-[#c45500] hover:underline pb-2 px-2">En cours d'expédition</button>
//         <button className="text-[#007185] hover:text-[#c45500] hover:underline pb-2 px-2">Annulées</button>
//       </div>
//       <div className="mt-8 text-center text-gray-600">
//         <p>Vous n'avez passé aucune commande au cours des 3 derniers mois.</p>
//         <button onClick={() => navigateTo('home')} className="mt-4 text-[#007185] hover:underline">Découvrez nos offres actuelles</button>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[#eaeded] font-sans text-[#0F1111] overflow-x-hidden">
      
//       {/* Toast Notification */}
//       {toastMessage && (
//         <div className="fixed top-[110px] left-1/2 transform -translate-x-1/2 z-[100] bg-green-600/95 backdrop-blur text-white px-6 py-3 rounded-md shadow-2xl flex items-center gap-3 animate-bounce border border-green-500">
//           <Check size={20} /> <span className="font-medium">{toastMessage}</span>
//         </div>
//       )}

//       {/* --- HEADER PRINCIPAL --- */}
//       <header className="sticky top-0 z-50">
//         <div className="bg-[#131921] h-[60px] flex items-center px-3 gap-2 text-white">
//           {/* Logo */}
//           <div 
//             className="p-2 border border-transparent hover:border-white cursor-pointer h-[50px] flex items-center shrink-0"
//             onClick={() => { resetAllFilters(); navigateTo('home'); }}
//           >
//              <div className="flex flex-col leading-none mt-1">
//                 <span className="text-2xl font-bold tracking-tighter">amazon<span className="text-[#febd69] font-normal text-sm">.cd</span></span>
//              </div>
//           </div>

//           {/* Location */}
//           <div className="hidden lg:flex items-center p-2 border border-transparent hover:border-white cursor-pointer shrink-0">
//             <MapPin size={18} className="mt-2 mr-1" />
//             <div className="text-[12px] leading-tight">
//               <p className="text-[#CCCCCC]">Livrer à</p>
//               <p className="font-bold whitespace-nowrap">Congo, République démocra...</p>
//             </div>
//           </div>

//           {/* Barre de Recherche */}
//           <div className="flex flex-grow h-10 mx-2 shadow-[0_0_0_2px_transparent] focus-within:shadow-[0_0_0_2px_#f3a847] rounded-md transition-shadow">
//             <select 
//                 value={selectedDept}
//                 onChange={(e) => { setSelectedDept(e.target.value); navigateTo('home'); }}
//                 className="bg-[#f3f3f3] text-[#555] text-[12px] px-3 rounded-l-md border-r border-gray-300 cursor-pointer outline-none hover:bg-[#e3e3e3] w-auto max-w-[150px] truncate"
//             >
//               {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
//             </select>
//             <div className="relative flex-grow">
//               <input 
//                 type="text" 
//                 value={searchQuery}
//                 onChange={(e) => { setSearchQuery(e.target.value); navigateTo('home'); }}
//                 className="w-full h-full px-3 text-black text-[15px] outline-none" 
//                 placeholder="Rechercher Amazon.cd"
//               />
//               {searchQuery && (
//                   <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black" onClick={() => setSearchQuery("")}>
//                     <X size={18} />
//                   </button>
//               )}
//             </div>
//             <div className="bg-[#febd69] hover:bg-[#f3a847] flex items-center justify-center w-[45px] rounded-r-md cursor-pointer transition-colors" onClick={() => navigateTo('home')}>
//               <Search size={24} className="text-[#333]" />
//             </div>
//           </div>

//           {/* Sous-Menu Langue */}
//           <div 
//             className="relative hidden md:flex items-center p-2 border border-transparent hover:border-white cursor-pointer font-bold text-[14px] shrink-0"
//             onMouseEnter={() => setIsLangMenuOpen(true)}
//             onMouseLeave={() => setIsLangMenuOpen(false)}
//           >
//              <span>FR</span> <ChevronDown size={12} className="ml-1 text-gray-400" />
//              {isLangMenuOpen && (
//                <div className="absolute top-full right-[-20px] w-[240px] bg-white text-[#111] shadow-[0_4px_12px_rgba(0,0,0,0.15)] rounded-sm p-4 z-[100] border border-gray-200 cursor-default">
//                   <div className="absolute top-[-8px] right-[30px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"></div>
//                   <p className="text-[13px] font-medium mb-2 border-b pb-2 text-gray-500">Changer de langue</p>
//                   <label className="flex items-center gap-2 mb-2 text-[13px] cursor-pointer"><input type="radio" name="lang" checked className="accent-[#e47911]"/> Français - FR</label>
//                   <label className="flex items-center gap-2 mb-2 text-[13px] cursor-pointer hover:text-[#e47911]"><input type="radio" name="lang" className="accent-[#e47911]"/> English - EN</label>
//                   <label className="flex items-center gap-2 mb-4 text-[13px] cursor-pointer hover:text-[#e47911]"><input type="radio" name="lang" className="accent-[#e47911]"/> Español - ES</label>
                  
//                   <p className="text-[13px] font-medium mb-2 border-b pb-2 text-gray-500">Changer de devise</p>
//                   <p className="text-[13px] font-bold flex justify-between items-center cursor-pointer hover:underline text-[#007185]">$ - USD - Dollar <ChevronRight size={14}/></p>
//                </div>
//              )}
//           </div>

//           {/* Account & Lists */}
//           <div 
//             className="relative p-2 border border-transparent hover:border-white cursor-pointer shrink-0"
//             onMouseEnter={() => setIsAccountMenuOpen(true)}
//             onMouseLeave={() => setIsAccountMenuOpen(false)}
//           >
//             <div className="text-[12px] leading-tight">
//               <p>Bonjour, Identifiez-vous</p>
//               <p className="font-bold flex items-center">Compte et listes <ChevronDown size={12} className="ml-1 text-gray-400" /></p>
//             </div>
            
//             {isAccountMenuOpen && (
//                 <div className="absolute top-full right-[-50px] w-[480px] bg-white text-[#111] shadow-[0_4px_12px_rgba(0,0,0,0.15)] rounded-sm p-0 z-[100] border border-gray-200 cursor-default">
//                     <div className="absolute top-[-8px] right-[65px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"></div>
//                     <div className="p-5 text-center border-b border-gray-100 bg-gray-50/50">
//                         <button className="bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] w-[200px] py-1.5 rounded-sm text-[13px] shadow-sm hover:from-[#f5d78e]">Identifiez-vous</button>
//                         <p className="text-[11px] mt-2">Nouveau client ? <span className="text-[#0066c0] hover:text-[#c45500] hover:underline cursor-pointer">Commencez ici.</span></p>
//                     </div>
//                     <div className="flex p-5 text-[13px]">
//                         <div className="w-1/2 border-r border-gray-100 pr-4">
//                             <p className="font-bold mb-2">Vos Listes</p>
//                             <ul className="space-y-1.5 text-gray-700">
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Créer une liste</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Trouver une liste ou un registre</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Liste de mariage</li>
//                             </ul>
//                         </div>
//                         <div className="w-1/2 pl-6">
//                             <p className="font-bold mb-2">Votre Compte</p>
//                             <ul className="space-y-1.5 text-gray-700">
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Compte</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer" onClick={() => navigateTo('orders')}>Commandes</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Recommandations</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Historique de navigation</li>
//                             </ul>
//                         </div>
//                     </div>
//                 </div>
//             )}
//           </div>

//           {/* Orders */}
//           <div className="hidden sm:block p-2 border border-transparent hover:border-white cursor-pointer shrink-0" onClick={() => navigateTo('orders')}>
//             <div className="text-[12px] leading-tight">
//               <p>Retours</p>
//               <p className="font-bold">et commandes</p>
//             </div>
//           </div>

//           {/* Cart */}
//           <div className="flex items-end p-2 border border-transparent hover:border-white cursor-pointer relative shrink-0" onClick={() => navigateTo('cart')}>
//             <div className="relative">
//               <span className="absolute top-[-5px] left-[13px] text-[#f08804] font-bold text-[16px]">
//                 {cart.reduce((a, b) => a + b.qty, 0)}
//               </span>
//               <ShoppingCart size={34} />
//             </div>
//             <span className="font-bold text-[14px] mb-1 ml-1">Panier</span>
//           </div>
//         </div>

//         {/* Subnav */}
//         <div className="bg-[#232f3e] h-[39px] flex items-center px-4 space-x-4 text-white text-[14px]">
//           <div className="flex items-center font-bold cursor-pointer hover:outline outline-1 outline-white p-1 h-full" onClick={() => setIsSidebarMenuOpen(true)}>
//             <Menu size={20} className="mr-1" /> Toutes
//           </div>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap" onClick={() => {resetAllFilters(); navigateTo('home');}}>Offres du jour</span>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Service client</span>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Vendre</span>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Cartes-cadeaux</span>
//         </div>
//       </header>

//       {/* --- ROUTAGE (VUES) --- */}
//       {currentPage === 'home' && (
//         <>
//           {/* --- CARROUSEL HÉRO DÉFILANT --- */}
//           <div className="relative w-full h-[250px] md:h-[400px] overflow-hidden group">
//             {HERO_IMAGES.map((img, idx) => (
//               <img 
//                 key={idx}
//                 src={img} 
//                 alt="Banner" 
//                 className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${currentSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`} 
//               />
//             ))}
//             {/* Gradient Overlay at Bottom */}
//             <div className="absolute inset-0 bg-gradient-to-t from-[#eaeded] via-transparent to-transparent z-20 pointer-events-none"></div>
            
//             {/* Boutons de Carrousel (Visibles au survol) */}
//             <button 
//               onClick={() => setCurrentSlide(prev => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)}
//               className="absolute left-4 top-1/3 z-30 p-2 opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none bg-transparent hover:bg-black/10 border-2 border-transparent hover:border-white rounded-md"
//             >
//               <ChevronLeft size={48} className="text-white drop-shadow-md" />
//             </button>
//             <button 
//               onClick={() => setCurrentSlide(prev => (prev + 1) % HERO_IMAGES.length)}
//               className="absolute right-4 top-1/3 z-30 p-2 opacity-0 group-hover:opacity-100 transition-opacity focus:outline-none bg-transparent hover:bg-black/10 border-2 border-transparent hover:border-white rounded-md"
//             >
//               <ChevronRight size={48} className="text-white drop-shadow-md" />
//             </button>
//           </div>

//           {/* --- MARKETPLACE --- */}
//           <div className="max-w-[1500px] mx-auto flex bg-white relative z-30 -mt-16 md:-mt-32 mb-10 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
            
//             {/* Sidebar Filtres */}
//             <aside className="w-[260px] p-4 border-r hidden md:block shrink-0 bg-white">
//               <div className="mb-6">
//                 <h3 className="font-bold text-[14px] mb-2 text-[#0F1111]">Département</h3>
//                 <ul className="space-y-1.5 text-[14px]">
//                   {(showAllDepts ? DEPARTMENTS : DEPARTMENTS.slice(0, 5)).map(dept => (
//                     <li key={dept} className="flex items-center gap-2">
//                       <input type="radio" id={`side-${dept}`} name="dept-side" checked={selectedDept === dept} onChange={() => setSelectedDept(dept)} className="accent-[#007185] w-4 h-4 cursor-pointer" />
//                       <label htmlFor={`side-${dept}`} className={`cursor-pointer hover:text-[#c45500] ${selectedDept === dept ? 'font-bold' : ''}`}>{dept}</label>
//                     </li>
//                   ))}
//                 </ul>
//                 {!showAllDepts && (
//                   <button onClick={() => setShowAllDepts(true)} className="text-[#007185] hover:text-[#c45500] hover:underline text-[12px] flex items-center mt-2">
//                     <ChevronDown size={14} className="mr-1" /> Voir plus
//                   </button>
//                 )}
//               </div>

//               <div className="mb-6 border-t pt-4">
//                 <h3 className="font-bold text-[14px] mb-2 text-[#0F1111]">Marques</h3>
//                 <div className="space-y-2 text-[14px]">
//                   {(showAllBrands ? BRANDS : BRANDS.slice(0, 4)).map(brand => (
//                     <label key={brand} className="flex items-center gap-2 cursor-pointer group">
//                       <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} className="rounded-sm accent-[#007185] w-4 h-4 cursor-pointer" />
//                       <span className={`group-hover:text-[#c45500] ${selectedBrands.includes(brand) ? 'font-bold' : ''}`}>{brand}</span>
//                     </label>
//                   ))}
//                 </div>
//                 {!showAllBrands && BRANDS.length > 4 && (
//                   <button onClick={() => setShowAllBrands(true)} className="text-[#007185] hover:text-[#c45500] hover:underline text-[12px] flex items-center mt-2">
//                     <ChevronDown size={14} className="mr-1" /> Voir plus
//                   </button>
//                 )}
//               </div>

//               <div className="border-t pt-4">
//                 <h3 className="font-bold text-[14px] mb-2 text-[#0F1111]">Avis clients</h3>
//                 <div className="space-y-2">
//                   <label className="flex items-center gap-2 cursor-pointer text-[14px]">
//                     <input type="radio" checked={minRating === 0} onChange={() => setMinRating(0)} className="accent-[#007185] w-4 h-4" /> Tous
//                   </label>
//                   <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 ml-6" onClick={() => setMinRating(4)}>
//                     <div className="flex text-[#ffa41c]">
//                       <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} className="text-gray-300" />
//                     </div>
//                     <span className={`text-[14px] ml-1 hover:text-[#c45500] hover:underline ${minRating === 4 ? 'font-bold text-[#c45500]' : 'text-gray-800'}`}>& en haut</span>
//                   </div>
//                 </div>
//               </div>
//             </aside>

//             {/* Contenu Résultats */}
//             <main className="flex-1 min-w-0 pb-10 bg-white">
//               {/* Quick Filters */}
//               <div className="flex items-center gap-2 p-4 border-b bg-white overflow-x-auto no-scrollbar sticky top-[100px] z-30">
//                 {QUICK_FILTERS.map((filter) => (
//                   <button 
//                     key={filter} 
//                     onClick={() => setActiveQuickFilter(activeQuickFilter === filter ? null : filter)}
//                     className={`px-4 py-1.5 border rounded-md text-[13px] font-medium transition whitespace-nowrap 
//                         ${activeQuickFilter === filter ? 'bg-[#e7f4f5] text-[#007185] border-[#007185]' : 'bg-white hover:bg-gray-50 border-gray-300 text-gray-700 shadow-sm'}`}
//                   >
//                     {filter}
//                   </button>
//                 ))}
//               </div>

//               {/* Barre de résumé */}
//               <div className="px-5 py-3 border-b text-[14px] text-gray-800 bg-white shadow-sm flex justify-between items-center">
//                  <div>
//                    {filteredProducts.length} résultats 
//                    {searchQuery && <span> pour <span className="text-[#c45500] font-bold">"{searchQuery}"</span></span>}
//                    {selectedDept !== "Tous" && <span> dans {selectedDept}</span>}
//                  </div>
//                  <select className="border bg-gray-50 rounded p-1 text-[13px] outline-none shadow-sm cursor-pointer">
//                     <option>Trier par : Pertinence</option>
//                     <option>Prix : Croissant</option>
//                     <option>Prix : Décroissant</option>
//                     <option>Avis clients</option>
//                  </select>
//               </div>

//               {/* Grille */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
//                 {filteredProducts.length > 0 ? (
//                     filteredProducts.map((product) => (
//                     <div key={product.id} className="group flex flex-col hover:shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-all duration-200 cursor-pointer p-2 border border-transparent hover:border-gray-200 rounded-lg bg-white">
//                         <div className="relative bg-[#f7f7f7] aspect-square flex items-center justify-center overflow-hidden mb-3 rounded-md border border-gray-100 p-4">
//                             <img src={product.image} alt={product.name} className="object-contain h-full w-full transition-transform duration-500 group-hover:scale-105 mix-blend-multiply" />
//                             <button 
//                                 onClick={(e) => { e.stopPropagation(); addToCart(product); }}
//                                 className="absolute bottom-2 right-2 bg-[#ffd814] p-2 rounded-full shadow-md hover:bg-[#f7ca00] transition-transform transform active:scale-90 border border-[#fcd200] z-10"
//                                 title="Ajouter au panier"
//                             >
//                                 <Plus size={20} className="text-[#0F1111]" />
//                             </button>
//                         </div>
//                         <div className="flex gap-2 items-center mb-1">
//                             {product.discount > 0 && <span className="bg-[#CC0C39] text-white text-[12px] font-bold px-1.5 py-0.5 rounded-sm">-{product.discount}%</span>}
//                             <span className="text-[#CC0C39] text-[12px] font-bold truncate">{product.tag}</span>
//                         </div>
//                         <div className="flex items-baseline mb-1 text-[#0F1111]">
//                             <span className="text-[28px] font-normal leading-none">{Math.floor(product.price)}</span>
//                             <span className="text-[13px] font-normal mt-1 self-start">{(product.price % 1).toFixed(2).substring(1)}</span>
//                             <span className="text-[13px] font-normal self-start ml-0.5">$</span>
//                             <span className="text-gray-500 line-through text-[12px] ml-2">Liste:{product.oldPrice}$</span>
//                         </div>
//                         <h4 className="text-[14px] text-[#0F1111] line-clamp-3 hover:text-[#c45500] leading-snug mb-2 font-medium flex-grow">
//                             {product.name}
//                         </h4>
//                         <div className="flex items-center text-[#ffa41c] mt-auto">
//                             {[...Array(5)].map((_, i) => (
//                                 <Star key={i} size={16} fill={i < product.rating ? "currentColor" : "none"} className={i < product.rating ? "" : "text-gray-300"} />
//                             ))}
//                             <span className="text-[#007185] text-[12px] ml-2 hover:text-[#c45500] hover:underline">{product.reviews.toLocaleString()}</span>
//                         </div>
//                         {product.prime && <span className="text-blue-500 font-bold italic text-[13px] mt-1">✓ prime</span>}
//                     </div>
//                     ))
//                 ) : (
//                     <div className="col-span-full py-20 text-center text-gray-500 flex flex-col items-center">
//                         <Search size={48} className="mb-4 opacity-20" />
//                         <p className="text-xl font-medium">Aucun produit ne correspond à votre sélection.</p>
//                         <button onClick={resetAllFilters} className="mt-6 px-6 py-2 border border-gray-300 rounded shadow-sm hover:bg-gray-50 text-black font-medium">
//                             Réinitialiser tous les filtres
//                         </button>
//                     </div>
//                 )}
//               </div>
//             </main>
//           </div>
//         </>
//       )}

//       {currentPage === 'cart' && <CartView />}
//       {currentPage === 'orders' && <OrdersView />}

//       {/* --- FOOTER --- */}
//       <footer className="bg-[#232f3e] text-white">
//         <div className="bg-[#37475a] text-[13px] py-4 text-center cursor-pointer hover:bg-[#485769] transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
//             Retour en haut
//         </div>
//         <div className="max-w-[1000px] mx-auto py-10 px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-[13px]">
//           <div className="space-y-2"><h4 className="font-bold text-[16px] mb-3">Nous connaître</h4><p className="text-gray-300 hover:underline cursor-pointer">Carrières</p><p className="text-gray-300 hover:underline cursor-pointer">À propos d'Amazon</p></div>
//           <div className="space-y-2"><h4 className="font-bold text-[16px] mb-3">Gagner de l'argent</h4><p className="text-gray-300 hover:underline cursor-pointer">Vendez sur Amazon</p><p className="text-gray-300 hover:underline cursor-pointer">Devenez partenaire</p></div>
//           <div className="space-y-2"><h4 className="font-bold text-[16px] mb-3">Moyens de paiement</h4><p className="text-gray-300 hover:underline cursor-pointer">Cartes de crédit</p><p className="text-gray-300 hover:underline cursor-pointer">Convertisseur de devises</p></div>
//           <div className="space-y-2"><h4 className="font-bold text-[16px] mb-3">Besoin d'aide ?</h4><p className="text-gray-300 hover:underline cursor-pointer" onClick={() => navigateTo('orders')}>Vos commandes</p><p className="text-gray-300 hover:underline cursor-pointer">Aide</p></div>
//         </div>
//         <div className="border-t border-gray-700 py-10 flex flex-col items-center gap-6">
//             <div className="flex gap-10 text-xs">
//                 <span className="border border-gray-600 px-3 py-1 rounded text-gray-300 cursor-pointer flex items-center gap-2"><Globe size={14}/> Français</span>
//                 <span className="border border-gray-600 px-3 py-1 rounded text-gray-300 cursor-pointer">$ USD - Dollar américain</span>
//             </div>
//             <p className="text-[11px] text-gray-400">© 1996-2026, Amazon.com, Inc. ou ses filiales</p>
//         </div>
//       </footer>
      
//       <style>{`
//         @keyframes slide-right { from { transform: translateX(-100%); } to { transform: translateX(0); } }
//         .animate-slide-right { animation: slide-right 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </div>
//   );
// };

// export default App;


























// import React, { useState, useMemo, useEffect } from 'react';
// import { 
//   ChevronRight, 
//   Star, 
//   Plus, 
//   Search, 
//   MapPin, 
//   ShoppingCart, 
//   Menu,
//   ChevronDown,
//   Globe,
//   X,
//   User,
//   Check
// } from 'lucide-react';

// // --- BASE DE DONNÉES ÉTENDUE (Inspirée de vos captures) ---
// const INITIAL_PRODUCTS = [
//   {
//     id: 1,
//     name: "Calendrier Skylight : Calendrier mural numérique de 15 pouces, écran tactile interactif pour la planification familiale",
//     price: 249.99,
//     oldPrice: 319.99,
//     discount: 22,
//     category: "Appareils et accessoires Amazon",
//     brand: "Skylight",
//     rating: 5,
//     reviews: 1425,
//     image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=400&q=80",
//     tag: "Offre à durée limitée",
//     prime: true
//   },
//   {
//     id: 2,
//     name: "Masque hydratant Bio-Collagen Real Deep de BIODANCE - Pack de 4",
//     price: 15.20,
//     oldPrice: 19.00,
//     discount: 20,
//     category: "Beauté",
//     brand: "BIODANCE",
//     rating: 4,
//     reviews: 8930,
//     image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80",
//     tag: "Offre à durée limitée",
//     prime: true
//   },
//   {
//     id: 3,
//     name: "Skylight Frame: 10 inch WiFi Digital Picture Frame, Email Photos from Anywhere",
//     price: 119.99,
//     oldPrice: 139.99,
//     discount: 14,
//     category: "Appareils et accessoires Amazon",
//     brand: "Skylight",
//     rating: 5,
//     reviews: 12450,
//     image: "https://images.unsplash.com/photo-1526170315876-3d8c4fcc7b74?auto=format&fit=crop&w=400&q=80",
//     tag: "Offre à durée limitée",
//     prime: false
//   },
//   {
//     id: 4,
//     name: "Tuyau d'arrosage extensible Flexi Hose avec buse à 8 fonctions",
//     price: 42.49,
//     oldPrice: 59.99,
//     discount: 29,
//     category: "Maison et Jardin",
//     brand: "Flexi Hose",
//     rating: 4,
//     reviews: 5320,
//     image: "https://images.unsplash.com/photo-1416879598555-220b8f60fbd8?auto=format&fit=crop&w=400&q=80",
//     tag: "Offre à durée limitée",
//     prime: true
//   },
//   {
//     id: 5,
//     name: "Disques toniques Medicube Deep Vita C pour le visage, hydratation 2%",
//     price: 14.90,
//     oldPrice: 32.00,
//     discount: 53,
//     category: "Beauté",
//     brand: "Medicube",
//     rating: 4,
//     reviews: 2150,
//     image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80",
//     tag: "Offre à durée limitée",
//     prime: true
//   },
//   {
//     id: 6,
//     name: "Bissell Little Green Nettoyeur de tapis et de tissus d'ameublement polyvalent",
//     price: 98.50,
//     oldPrice: 123.59,
//     discount: 20,
//     category: "Appareils électroménagers",
//     brand: "Bissell",
//     rating: 5,
//     reviews: 45000,
//     image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80",
//     tag: "Meilleure vente",
//     prime: true
//   },
//   {
//     id: 7,
//     name: "Philips Sonicare 4100 Brosse à dents électrique rechargeable",
//     price: 39.99,
//     oldPrice: 49.99,
//     discount: 20,
//     category: "Beauté",
//     brand: "Philips",
//     rating: 4,
//     reviews: 18000,
//     image: "https://images.unsplash.com/photo-1559523161-0fc0d6b3865b?auto=format&fit=crop&w=400&q=80",
//     tag: "Choix d'Amazon",
//     prime: true
//   },
//   {
//     id: 8,
//     name: "Friteuse à air Cosori Pro II 5.8-Quart",
//     price: 99.99,
//     oldPrice: 129.99,
//     discount: 23,
//     category: "Appareils électroménagers",
//     brand: "Cosori",
//     rating: 5,
//     reviews: 32000,
//     image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80",
//     tag: "Offre éclair",
//     prime: true
//   },
//   {
//     id: 9,
//     name: "Amazon Basics - Câble HDMI 2.0 Haut Débit, 1.8m",
//     price: 7.99,
//     oldPrice: 9.99,
//     discount: 20,
//     category: "Appareils et accessoires Amazon",
//     brand: "Amazon Basics",
//     rating: 4,
//     reviews: 89000,
//     image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80",
//     tag: "Meilleure vente",
//     prime: true
//   },
//   {
//     id: 10,
//     name: "Nutramax Laboratories Cosequin Santé Articulaire pour Chiens",
//     price: 62.69,
//     oldPrice: 65.99,
//     discount: 5,
//     category: "Animalerie",
//     brand: "Nutramax",
//     rating: 5,
//     reviews: 978,
//     image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80",
//     tag: "Économisez en vous abonnant",
//     prime: true
//   }
// ];

// const DEPARTMENTS = [
//   "Tous", 
//   "Appareils et accessoires Amazon", 
//   "Appareils électroménagers", 
//   "Arts, artisanat et couture", 
//   "Beauté", 
//   "Livres audio et originaux Audible",
//   "Maison et Jardin",
//   "Animalerie"
// ];

// // Extraction dynamique des marques uniques depuis la DB
// const BRANDS = Array.from(new Set(INITIAL_PRODUCTS.map(p => p.brand))).sort();
// const QUICK_FILTERS = ["Offres éclair", "Les produits préférés des clients", "Sortie", "Prix le plus bas depuis 365 jours", "Marques haut de gamme", "Vente finale", "Beauté"];

// const App = () => {
//   // --- ÉTATS GLOBAUX ---
//   const [cart, setCart] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedDept, setSelectedDept] = useState("Tous");
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [minRating, setMinRating] = useState(0);
//   const [activeQuickFilter, setActiveQuickFilter] = useState(null);
  
//   // États de l'interface
//   const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
//   const [isSidebarMenuOpen, setIsSidebarMenuOpen] = useState(false);
//   const [toastMessage, setToastMessage] = useState(null);

//   // --- LOGIQUE DE FILTRAGE ULTIME ---
//   const filteredProducts = useMemo(() => {
//     return INITIAL_PRODUCTS.filter(product => {
//       // 1. Recherche par texte
//       const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
//       // 2. Filtre par département (Radio buttons)
//       const matchDept = selectedDept === "Tous" || product.category === selectedDept;
      
//       // 3. Filtre par marque (Checkboxes - Si vide = on montre tout)
//       const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      
//       // 4. Filtre par étoiles (Avis clients)
//       const matchRating = product.rating >= minRating;

//       // 5. Filtre rapide du haut
//       let matchQuick = true;
//       if (activeQuickFilter) {
//         if (activeQuickFilter === "Offres éclair") matchQuick = product.tag.includes("Offre");
//         if (activeQuickFilter === "Beauté") matchQuick = product.category === "Beauté";
//         if (activeQuickFilter === "Les produits préférés des clients") matchQuick = product.rating === 5;
//       }

//       return matchSearch && matchDept && matchBrand && matchRating && matchQuick;
//     });
//   }, [searchQuery, selectedDept, selectedBrands, minRating, activeQuickFilter]);

//   // --- HANDLERS ---
//   const toggleBrand = (brand) => {
//     setSelectedBrands(prev => 
//       prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
//     );
//   };

//   const addToCart = (product) => {
//     setCart(prev => [...prev, product]);
//     showToast(`${product.name.substring(0, 30)}... ajouté au panier !`);
//   };

//   const showToast = (msg) => {
//     setToastMessage(msg);
//     setTimeout(() => setToastMessage(null), 3000);
//   };

//   const resetAllFilters = () => {
//     setSearchQuery("");
//     setSelectedDept("Tous");
//     setSelectedBrands([]);
//     setMinRating(0);
//     setActiveQuickFilter(null);
//   };

//   return (
//     <div className="min-h-screen bg-white font-sans text-[#0F1111]">
      
//       {/* Toast Notification */}
//       {toastMessage && (
//         <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[100] bg-green-600 text-white px-6 py-3 rounded shadow-2xl flex items-center gap-2 animate-bounce">
//           <Check size={20} /> {toastMessage}
//         </div>
//       )}

//       {/* --- MENU HAMBURGER LATÉRAL (Le vrai menu Amazon) --- */}
//       {isSidebarMenuOpen && (
//         <div className="fixed inset-0 z-[100] flex">
//           <div 
//             className="absolute inset-0 bg-black bg-opacity-70 transition-opacity" 
//             onClick={() => setIsSidebarMenuOpen(false)}
//           ></div>
//           <div className="relative w-[365px] bg-white h-full overflow-y-auto animate-slide-right flex flex-col shadow-2xl">
//             {/* Header Menu */}
//             <div className="bg-[#232f3e] text-white p-4 flex items-center text-lg font-bold">
//               <User size={28} className="mr-3 bg-gray-100 text-gray-800 rounded-full p-1" />
//               Bonjour, Identifiez-vous
//               <button className="ml-auto absolute right-[-45px] top-4 text-white hover:text-gray-300" onClick={() => setIsSidebarMenuOpen(false)}>
//                 <X size={32} />
//               </button>
//             </div>
//             {/* Contenu Menu */}
//             <div className="py-2 flex-grow overflow-y-auto">
//               <div className="py-2 border-b border-gray-300">
//                 <h3 className="px-8 py-2 font-extrabold text-[16px]">Tendances</h3>
//                 <ul className="text-gray-700 text-[14px]">
//                   <li className="px-8 py-3 hover:bg-gray-100 cursor-pointer">Meilleures ventes</li>
//                   <li className="px-8 py-3 hover:bg-gray-100 cursor-pointer">Dernières nouveautés</li>
//                   <li className="px-8 py-3 hover:bg-gray-100 cursor-pointer">Movers & Shakers</li>
//                 </ul>
//               </div>
//               <div className="py-2 border-b border-gray-300">
//                 <h3 className="px-8 py-2 font-extrabold text-[16px]">Rechercher par département</h3>
//                 <ul className="text-gray-700 text-[14px]">
//                   {DEPARTMENTS.filter(d => d !== "Tous").map(dept => (
//                     <li 
//                       key={dept}
//                       className="px-8 py-3 hover:bg-gray-100 cursor-pointer flex justify-between items-center"
//                       onClick={() => {
//                         setSelectedDept(dept);
//                         setIsSidebarMenuOpen(false);
//                       }}
//                     >
//                       {dept} <ChevronRight size={18} className="text-gray-400" />
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//               <div className="py-2">
//                 <h3 className="px-8 py-2 font-extrabold text-[16px]">Aide & Paramètres</h3>
//                 <ul className="text-gray-700 text-[14px]">
//                   <li className="px-8 py-3 hover:bg-gray-100 cursor-pointer">Votre compte</li>
//                   <li className="px-8 py-3 hover:bg-gray-100 cursor-pointer flex items-center"><Globe size={16} className="mr-2"/> Français</li>
//                   <li className="px-8 py-3 hover:bg-gray-100 cursor-pointer text-blue-600">Se connecter</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* --- HEADER PRINCIPAL --- */}
//       <header className="sticky top-0 z-50">
//         <div className="bg-[#131921] h-[60px] flex items-center px-3 gap-2 text-white">
//           {/* Logo */}
//           <div 
//             className="p-2 border border-transparent hover:border-white cursor-pointer h-[50px] flex items-center shrink-0"
//             onClick={resetAllFilters}
//           >
//              <div className="flex flex-col leading-none mt-1">
//                 <span className="text-2xl font-bold tracking-tighter">amazon<span className="text-[#febd69] font-normal text-sm">.cd</span></span>
//              </div>
//           </div>

//           {/* Location */}
//           <div className="hidden lg:flex items-center p-2 border border-transparent hover:border-white cursor-pointer shrink-0">
//             <MapPin size={18} className="mt-2 mr-1" />
//             <div className="text-[12px] leading-tight">
//               <p className="text-[#CCCCCC]">Livrer à</p>
//               <p className="font-bold whitespace-nowrap">Congo, République démocra...</p>
//             </div>
//           </div>

//           {/* Barre de Recherche */}
//           <div className="flex flex-grow h-10 mx-2 shadow-[0_0_0_2px_transparent] focus-within:shadow-[0_0_0_2px_#f3a847] rounded-md transition-shadow">
//             <select 
//                 value={selectedDept}
//                 onChange={(e) => setSelectedDept(e.target.value)}
//                 className="bg-[#f3f3f3] text-[#555] text-[12px] px-3 rounded-l-md border-r border-gray-300 cursor-pointer outline-none hover:bg-[#e3e3e3] max-w-[150px] truncate"
//             >
//               {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
//             </select>
//             <div className="relative flex-grow">
//               <input 
//                 type="text" 
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full h-full px-3 text-black text-[15px] outline-none" 
//                 placeholder="Rechercher Amazon.cd"
//               />
//               {searchQuery && (
//                   <button 
//                     className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black"
//                     onClick={() => setSearchQuery("")}
//                   >
//                     <X size={18} />
//                   </button>
//               )}
//             </div>
//             <div className="bg-[#febd69] hover:bg-[#f3a847] flex items-center justify-center w-[45px] rounded-r-md cursor-pointer transition-colors">
//               <Search size={24} className="text-[#333]" />
//             </div>
//           </div>

//           {/* Language */}
//           <div className="hidden md:flex items-center p-2 border border-transparent hover:border-white cursor-pointer font-bold text-[14px] shrink-0">
//              <span>FR</span> <ChevronDown size={12} className="ml-1 text-gray-400" />
//           </div>

//           {/* Account & Lists */}
//           <div 
//             className="relative p-2 border border-transparent hover:border-white cursor-pointer shrink-0"
//             onMouseEnter={() => setIsAccountMenuOpen(true)}
//             onMouseLeave={() => setIsAccountMenuOpen(false)}
//           >
//             <div className="text-[12px] leading-tight">
//               <p>Bonjour, Identifiez-vous</p>
//               <p className="font-bold flex items-center">Compte et listes <ChevronDown size={12} className="ml-1 text-gray-400" /></p>
//             </div>
            
//             {/* Dropdown Menu Complet */}
//             {isAccountMenuOpen && (
//                 <div className="absolute top-full right-[-50px] w-[480px] bg-white text-[#111] shadow-[0_4px_12px_rgba(0,0,0,0.15)] rounded-sm p-0 z-[100] border border-gray-200 cursor-default">
//                     <div className="absolute top-[-8px] right-[65px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"></div>
//                     <div className="p-5 text-center border-b border-gray-100">
//                         <button className="bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] w-[200px] py-1.5 rounded-sm text-[13px] shadow-sm hover:from-[#f5d78e]">Identifiez-vous</button>
//                         <p className="text-[11px] mt-2">Nouveau client ? <span className="text-[#0066c0] hover:text-[#c45500] hover:underline cursor-pointer">Commencez ici.</span></p>
//                     </div>
//                     <div className="flex p-5 text-[13px]">
//                         <div className="w-1/2 border-r border-gray-100 pr-4">
//                             <p className="font-bold mb-2">Vos Listes</p>
//                             <ul className="space-y-1 text-gray-700">
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Créer une liste</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Trouver une liste ou un registre</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Liste de mariage</li>
//                             </ul>
//                         </div>
//                         <div className="w-1/2 pl-6">
//                             <p className="font-bold mb-2">Votre Compte</p>
//                             <ul className="space-y-1 text-gray-700">
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Compte</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Commandes</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Recommandations</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Historique de navigation</li>
//                                 <li className="hover:text-[#c45500] hover:underline cursor-pointer">Vos préférences d'achat</li>
//                             </ul>
//                         </div>
//                     </div>
//                 </div>
//             )}
//           </div>

//           {/* Orders */}
//           <div className="hidden sm:block p-2 border border-transparent hover:border-white cursor-pointer shrink-0">
//             <div className="text-[12px] leading-tight">
//               <p>Retours</p>
//               <p className="font-bold">et commandes</p>
//             </div>
//           </div>

//           {/* Cart */}
//           <div className="flex items-end p-2 border border-transparent hover:border-white cursor-pointer relative shrink-0">
//             <div className="relative">
//               <span className="absolute top-[-5px] left-[13px] text-[#f08804] font-bold text-[16px]">{cart.length}</span>
//               <ShoppingCart size={34} />
//             </div>
//             <span className="font-bold text-[14px] mb-1 ml-1">Panier</span>
//           </div>
//         </div>

//         {/* Subnav */}
//         <div className="bg-[#232f3e] h-[39px] flex items-center px-4 space-x-4 text-white text-[14px]">
//           <div 
//             className="flex items-center font-bold cursor-pointer hover:outline outline-1 outline-white p-1 h-full"
//             onClick={() => setIsSidebarMenuOpen(true)}
//           >
//             <Menu size={20} className="mr-1" /> Tous
//           </div>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Offres du jour</span>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Service client</span>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Vendre</span>
//           <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Cartes-cadeaux</span>
//         </div>
//       </header>

//       {/* --- MARKETPLACE (Inspiré de l'image 738f55) --- */}
//       <div className="max-w-[1500px] mx-auto flex bg-white relative">
        
//         {/* --- COLONNE FILTRES (SIDEBAR GAUCHE) --- */}
//         <aside className="w-[260px] p-4 border-r hidden md:block shrink-0">
          
//           {/* Département (Boutons Radio Fonctionnels) */}
//           <div className="mb-6">
//             <h3 className="font-bold text-[14px] mb-2 text-[#0F1111]">Département</h3>
//             <ul className="space-y-1.5 text-[14px]">
//               {DEPARTMENTS.map(dept => (
//                 <li key={dept} className="flex items-center gap-2">
//                   <input 
//                     type="radio" 
//                     id={`side-${dept}`} 
//                     name="dept-side" 
//                     checked={selectedDept === dept}
//                     onChange={() => setSelectedDept(dept)}
//                     className="accent-[#007185] w-4 h-4 cursor-pointer"
//                   />
//                   <label htmlFor={`side-${dept}`} className={`cursor-pointer hover:text-[#c45500] ${selectedDept === dept ? 'font-bold' : ''}`}>
//                     {dept}
//                   </label>
//                 </li>
//               ))}
//             </ul>
//             <button className="text-[#007185] hover:text-[#c45500] hover:underline text-[12px] flex items-center mt-2">
//               <ChevronDown size={14} className="mr-1" /> Voir plus
//             </button>
//           </div>

//           {/* Marques (Checkboxes Fonctionnels) */}
//           <div className="mb-6 border-t pt-4">
//             <h3 className="font-bold text-[14px] mb-2 text-[#0F1111]">Marques</h3>
//             <div className="space-y-2 text-[14px]">
//               {BRANDS.map(brand => (
//                 <label key={brand} className="flex items-center gap-2 cursor-pointer group">
//                   <input 
//                     type="checkbox" 
//                     checked={selectedBrands.includes(brand)}
//                     onChange={() => toggleBrand(brand)}
//                     className="rounded-sm accent-[#007185] w-4 h-4 cursor-pointer"
//                   />
//                   <span className={`group-hover:text-[#c45500] ${selectedBrands.includes(brand) ? 'font-bold' : ''}`}>
//                     {brand}
//                   </span>
//                 </label>
//               ))}
//             </div>
//             <button className="text-[#007185] hover:text-[#c45500] hover:underline text-[12px] flex items-center mt-2">
//               <ChevronDown size={14} className="mr-1" /> Voir plus
//             </button>
//           </div>

//           {/* Avis clients (Étoiles Fonctionnelles) */}
//           <div className="border-t pt-4">
//             <h3 className="font-bold text-[14px] mb-2 text-[#0F1111]">Avis clients</h3>
//             <div className="space-y-2">
//               {/* Option: Tout voir */}
//               <label className="flex items-center gap-2 cursor-pointer text-[14px]">
//                  <input type="radio" checked={minRating === 0} onChange={() => setMinRating(0)} className="accent-[#007185] w-4 h-4" />
//                  Tous
//               </label>
//               {/* Option: 4 étoiles et plus */}
//               <div 
//                 className="flex items-center gap-1 cursor-pointer hover:opacity-80 ml-6"
//                 onClick={() => setMinRating(4)}
//               >
//                 <div className="flex text-[#ffa41c]">
//                   <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} className="text-gray-300" />
//                 </div>
//                 <span className={`text-[14px] ml-1 hover:text-[#c45500] hover:underline ${minRating === 4 ? 'font-bold text-[#c45500]' : 'text-gray-800'}`}>& en haut</span>
//               </div>
//             </div>
//           </div>
//         </aside>

//         {/* --- CONTENU PRINCIPAL (RÉSULTATS) --- */}
//         <main className="flex-1 min-w-0 pb-10">
          
//           {/* Quick Filters (Pills) */}
//           <div className="flex items-center gap-2 p-4 border-b bg-white overflow-x-auto no-scrollbar sticky top-[100px] z-30">
//             {QUICK_FILTERS.map((filter) => (
//               <button 
//                 key={filter} 
//                 onClick={() => setActiveQuickFilter(activeQuickFilter === filter ? null : filter)}
//                 className={`px-4 py-2 border rounded-md text-[13px] font-medium transition whitespace-nowrap 
//                     ${activeQuickFilter === filter 
//                         ? 'bg-[#e7f4f5] text-[#007185] border-[#007185]' 
//                         : 'bg-white hover:bg-gray-50 border-gray-300 text-gray-700 shadow-sm'}`}
//               >
//                 {filter}
//               </button>
//             ))}
//             <button className="px-2 py-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"><ChevronRight size={18} /></button>
//           </div>

//           {/* Barre de résumé des résultats */}
//           <div className="px-5 py-3 border-b text-[14px] text-gray-800 bg-white">
//              {filteredProducts.length} résultats 
//              {searchQuery && <span> pour <span className="text-[#c45500] font-bold">"{searchQuery}"</span></span>}
//              {selectedDept !== "Tous" && <span> dans {selectedDept}</span>}
//           </div>

//           {/* Grille des Produits (Inspiré de l'image 738f55) */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 p-6">
//             {filteredProducts.length > 0 ? (
//                 filteredProducts.map((product) => (
//                 <div key={product.id} className="group flex flex-col hover:shadow-lg transition-all duration-200 cursor-pointer">
                    
//                     {/* Image Box */}
//                     <div className="relative bg-[#f7f7f7] aspect-square flex items-center justify-center overflow-hidden mb-3 rounded-md border border-gray-100 p-4">
//                         <img 
//                             src={product.image} 
//                             alt={product.name} 
//                             className="object-contain h-full w-full transition-transform duration-500 group-hover:scale-105" 
//                         />
//                         {/* Bouton Plus Jaune (Ajout au Panier) */}
//                         <button 
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 addToCart(product);
//                             }}
//                             className="absolute bottom-2 right-2 bg-[#ffd814] p-2 rounded-full shadow-md hover:bg-[#f7ca00] transition-colors border border-[#fcd200] z-10"
//                         >
//                             <Plus size={20} className="text-[#0F1111]" />
//                         </button>
//                     </div>

//                     {/* Étiquettes Rouges de Réduction */}
//                     <div className="flex gap-2 items-center mb-1">
//                         <span className="bg-[#CC0C39] text-white text-[12px] font-bold px-1.5 py-0.5 rounded-sm">
//                             {product.discount}% de réduction
//                         </span>
//                         <span className="text-[#CC0C39] text-[12px] font-bold">{product.tag}</span>
//                     </div>

//                     {/* Prix */}
//                     <div className="flex items-baseline mb-1 text-[#0F1111]">
//                         <span className="text-[24px] font-medium leading-none">{Math.floor(product.price)}</span>
//                         <span className="text-[12px] font-medium mt-1 self-start">{(product.price % 1).toFixed(2).substring(1)}</span>
//                         <span className="text-[12px] font-medium self-start ml-0.5">$</span>
//                         <span className="text-gray-500 line-through text-[12px] ml-2">
//                             Liste:{product.oldPrice}$
//                         </span>
//                     </div>

//                     {/* Titre */}
//                     <h4 className="text-[14px] text-[#0F1111] line-clamp-2 hover:text-[#c45500] leading-snug mb-2 font-medium">
//                         {product.name}
//                     </h4>

//                     {/* Étoiles & Avis (Bonus) */}
//                     <div className="flex items-center text-[#ffa41c] mt-auto">
//                         {[...Array(5)].map((_, i) => (
//                             <Star 
//                                 key={i} 
//                                 size={14} 
//                                 fill={i < product.rating ? "currentColor" : "none"} 
//                                 className={i < product.rating ? "" : "text-gray-300"} 
//                             />
//                         ))}
//                         <span className="text-[#007185] text-[12px] ml-2 hover:text-[#c45500] hover:underline">
//                             {product.reviews.toLocaleString()}
//                         </span>
//                     </div>
//                     {product.prime && <span className="text-blue-500 font-bold italic text-sm mt-1">✓ prime</span>}
//                 </div>
//                 ))
//             ) : (
//                 <div className="col-span-full py-20 text-center text-gray-500 flex flex-col items-center">
//                     <Search size={48} className="mb-4 opacity-20" />
//                     <p className="text-xl font-medium">Aucun produit ne correspond à votre sélection.</p>
//                     <button 
//                         onClick={resetAllFilters}
//                         className="mt-6 px-6 py-2 border border-gray-300 rounded shadow-sm hover:bg-gray-50 text-black font-medium"
//                     >
//                         Réinitialiser tous les filtres
//                     </button>
//                 </div>
//             )}
//           </div>
//         </main>
//       </div>

//       {/* --- FOOTER --- */}
//       <footer className="bg-[#232f3e] text-white">
//         <div 
//             className="bg-[#37475a] text-[13px] py-4 text-center cursor-pointer hover:bg-[#485769] transition-colors"
//             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//         >
//             Retour en haut
//         </div>
//         <div className="max-w-[1000px] mx-auto py-10 px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-[13px]">
//           <div className="space-y-2">
//             <h4 className="font-bold text-[16px] mb-3">Nous connaître</h4>
//             <p className="text-gray-300 hover:underline cursor-pointer">Carrières</p>
//             <p className="text-gray-300 hover:underline cursor-pointer">À propos d'Amazon</p>
//             <p className="text-gray-300 hover:underline cursor-pointer">Durabilité</p>
//           </div>
//           <div className="space-y-2">
//             <h4 className="font-bold text-[16px] mb-3">Gagner de l'argent</h4>
//             <p className="text-gray-300 hover:underline cursor-pointer">Vendez sur Amazon</p>
//             <p className="text-gray-300 hover:underline cursor-pointer">Devenez partenaire</p>
//           </div>
//           <div className="space-y-2">
//             <h4 className="font-bold text-[16px] mb-3">Moyens de paiement</h4>
//             <p className="text-gray-300 hover:underline cursor-pointer">Cartes de crédit</p>
//             <p className="text-gray-300 hover:underline cursor-pointer">Convertisseur de devises</p>
//           </div>
//           <div className="space-y-2">
//             <h4 className="font-bold text-[16px] mb-3">Besoin d'aide ?</h4>
//             <p className="text-gray-300 hover:underline cursor-pointer">Votre compte</p>
//             <p className="text-gray-300 hover:underline cursor-pointer">Aide</p>
//           </div>
//         </div>
//         <div className="border-t border-gray-700 py-10 flex flex-col items-center gap-6">
//             <div className="flex gap-10 text-xs">
//                 <span className="border border-gray-600 px-3 py-1 rounded text-gray-300 cursor-pointer flex items-center gap-2"><Globe size={14}/> Français</span>
//                 <span className="border border-gray-600 px-3 py-1 rounded text-gray-300 cursor-pointer">$ USD - Dollar américain</span>
//             </div>
//             <p className="text-[11px] text-gray-400">© 1996-2026, Amazon.com, Inc. ou ses filiales</p>
//         </div>
//       </footer>
      
//       {/* Animation Styles */}
//       <style>{`
//         @keyframes slide-right {
//           from { transform: translateX(-100%); }
//           to { transform: translateX(0); }
//         }
//         .animate-slide-right { animation: slide-right 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </div>
//   );
// };

// export default App;




















// import React from 'react';
// import { ChevronRight, Star, Plus } from 'lucide-react';

// const products = [
//   {
//     id: 1,
//     name: "Calendrier Skylight : Calendrier mural numérique de 15 pouces",
//     price: 249.99,
//     oldPrice: 319.99,
//     discount: 22,
//     image: "https://via.placeholder.com/200x150", // Remplacez par vos images
//     tag: "Offre à durée limitée"
//   },
//   {
//     id: 2,
//     name: "Masque hydratant Bio-Collagen Real Deep de BIODANCE",
//     price: 15.20,
//     oldPrice: 19.00,
//     discount: 20,
//     image: "https://via.placeholder.com/200x150",
//     tag: "Offre à durée limitée"
//   },
//   // Ajoutez d'autres produits ici...
// ];

// const Marketplace = () => {
//   return (
//     <div className="flex bg-white min-h-screen font-sans text-sm text-gray-800">
      
//       {/* --- Sidebar (Barre Latérale) --- */}
//       <aside className="w-64 p-4 border-r hidden md:block">
//         <section className="mb-6">
//           <h3 className="font-bold mb-2">Département</h3>
//           <ul className="space-y-2">
//             <li className="flex items-center gap-2"><input type="radio" name="dept" defaultChecked /> Tous</li>
//             <li className="text-gray-600 hover:text-orange-600 cursor-pointer">Appareils et accessoires</li>
//             <li className="text-gray-600 hover:text-orange-600 cursor-pointer">Arts, artisanat et couture</li>
//           </ul>
//           <button className="text-blue-600 mt-2 flex items-center">Voir plus</button>
//         </section>

//         <section className="mb-6 border-t pt-4">
//           <h3 className="font-bold mb-2">Marques</h3>
//           <ul className="space-y-2">
//             <li className="flex items-center gap-2"><input type="checkbox" /> Amazone</li>
//             <li className="flex items-center gap-2"><input type="checkbox" /> BIODANCE</li>
//           </ul>
//         </section>

//         <section className="border-t pt-4">
//           <h3 className="font-bold mb-2">Avis clients</h3>
//           <div className="flex items-center text-orange-400 gap-1">
//             <Star size={16} fill="currentColor" />
//             <Star size={16} fill="currentColor" />
//             <Star size={16} fill="currentColor" />
//             <Star size={16} />
//             <span className="text-gray-600 ml-1">& en haut</span>
//           </div>
//         </section>
//       </aside>

//       {/* --- Contenu Principal --- */}
//       <main className="flex-1">
        
//         {/* Barre de filtres supérieure */}
//         <div className="flex items-center gap-2 p-4 border-b overflow-x-auto whitespace-nowrap bg-gray-50">
//           {["Offres éclair", "Produits préférés", "Sortie", "Prix bas", "Marques haut de gamme"].map((filter) => (
//             <button key={filter} className="px-4 py-2 bg-white border rounded-lg hover:shadow-sm transition">
//               {filter}
//             </button>
//           ))}
//           <button className="p-2 border rounded-full bg-white"><ChevronRight size={18} /></button>
//         </div>

//         {/* Grille de Produits */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 p-6">
//           {products.map((product) => (
//             <div key={product.id} className="group cursor-pointer">
//               {/* Image & Bouton Plus */}
//               <div className="relative bg-gray-100 rounded-md aspect-square flex items-center justify-center overflow-hidden mb-3">
//                 <img src={product.image} alt={product.name} className="object-contain h-4/5 w-4/5 transition-transform group-hover:scale-105" />
//                 <button className="absolute bottom-2 right-2 bg-yellow-400 p-2 rounded-full shadow-md hover:bg-yellow-500">
//                   <Plus size={20} />
//                 </button>
//               </div>

//               {/* Badges de réduction */}
//               <div className="flex gap-2 items-center mb-1">
//                 <span className="bg-red-700 text-white text-xs font-bold px-2 py-1">
//                   {product.discount}% de réduction
//                 </span>
//                 <span className="text-red-700 text-xs font-bold">{product.tag}</span>
//               </div>

//               {/* Prix */}
//               <div className="flex items-baseline gap-2 mb-1">
//                 <span className="text-xl font-medium">{product.price}$</span>
//                 <span className="text-gray-500 line-through text-xs">Liste: {product.oldPrice}$</span>
//               </div>

//               {/* Titre */}
//               <h4 className="text-sm line-clamp-2 hover:text-orange-700 leading-tight">
//                 {product.name}
//               </h4>
//             </div>
//           ))}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Marketplace;