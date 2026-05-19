// import React, { useState, useEffect, useMemo } from 'react';
// import { 
//   Menu, Search, ShoppingCart, MapPin, ChevronDown, User, 
//   X, Star, ArrowLeft, Globe, ChevronRight, ChevronLeft
// } from 'lucide-react';

// // --- MOCK DATA ---
// const categories = [
//   "Toutes nos catégories", "Arts et artisanat", "Automobile", "Bébé", 
//   "Beauté et soins", "Livres", "Mode masculine", "Ordinateurs", 
//   "Offres", "Musique numérique", "Électronique", "Mode féminine"
// ];

// const mockProducts = [
//   { id: 1, title: "T-shirt basique en coton pour homme", price: 15.99, rating: 4.5, reviews: 12453, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", category: "Mode" },
//   { id: 2, title: "Casque Audio Sans Fil à Réduction de Bruit", price: 299.00, rating: 4.8, reviews: 8432, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", category: "Électronique" },
//   { id: 3, title: "Montre Connectée Sport Étanche", price: 129.50, rating: 4.3, reviews: 3211, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", category: "Électronique" },
//   { id: 4, title: "Set de pinceaux de maquillage professionnels", price: 24.99, rating: 4.6, reviews: 563, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80", category: "Beauté" },
//   { id: 5, title: "Sac à dos de voyage vintage en toile", price: 45.00, rating: 4.4, reviews: 1890, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", category: "Bagages" },
//   { id: 6, title: "Console de Jeu Nouvelle Génération", price: 499.99, rating: 4.9, reviews: 25400, image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&q=80", category: "Jeux vidéo" },
//   { id: 7, title: "Chaussures de course légères", price: 79.99, rating: 4.2, reviews: 432, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", category: "Mode" },
//   { id: 8, title: "Ensemble de Casseroles Antiadhésives", price: 110.00, rating: 4.7, reviews: 675, image: "https://images.unsplash.com/photo-1584990347449-a6abddde9e36?w=500&q=80", category: "Cuisine" },
//   { id: 9, title: "Livre d'Architecture Moderne", price: 35.50, rating: 4.8, reviews: 120, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80", category: "Livres" },
//   { id: 10, title: "Lunettes de soleil polarisées", price: 22.00, rating: 4.1, reviews: 89, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80", category: "Mode" }
// ];

// // --- COMPONENTS ---

// const StarRating = ({ rating, reviews }) => {
//   return (
//     <div className="flex items-center space-x-1 mt-1">
//       <div className="flex">
//         {[1, 2, 3, 4, 5].map((star) => (
//           <Star 
//             key={star} 
//             size={16} 
//             className={`${star <= Math.round(rating) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'} `}
//           />
//         ))}
//       </div>
//       <span className="text-blue-600 text-sm hover:text-orange-500 hover:underline cursor-pointer">
//         {reviews.toLocaleString()}
//       </span>
//     </div>
//   );
// };

// export default function App() {
//   const [currentView, setCurrentView] = useState('home'); // 'home', 'product', 'search'
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState('Toutes');
//   const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

//   // Handle Search
//   const handleSearch = (e) => {
//     const query = e.target.value;
//     setSearchQuery(query);
//     if (query.trim() !== '') {
//       setCurrentView('search');
//     } else {
//       setCurrentView('home');
//     }
//   };

//   const filteredProducts = useMemo(() => {
//     return mockProducts.filter(p => 
//       p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       p.category.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//   }, [searchQuery]);

//   const navigateToProduct = (product) => {
//     setSelectedProduct(product);
//     setCurrentView('product');
//     window.scrollTo(0, 0);
//   };

//   const goHome = () => {
//     setCurrentView('home');
//     setSearchQuery('');
//     setSelectedProduct(null);
//     window.scrollTo(0, 0);
//   };

//   return (
//     <div className="min-h-screen bg-[#e3e6e6] font-sans flex flex-col">
//       {/* HEADER TOP ROW */}
//       <header className="bg-[#131921] text-white flex flex-col sm:flex-row items-center p-2 gap-2 sticky top-0 z-40">
        
//         {/* Logo & Mobile Menu */}
//         <div className="flex items-center w-full sm:w-auto justify-between">
//           <div className="flex items-center">
//             <button 
//               className="sm:hidden p-2 hover:border-white border border-transparent rounded cursor-pointer"
//               onClick={() => setIsSidebarOpen(true)}
//             >
//               <Menu size={24} />
//             </button>
//             <div 
//               className="flex items-center hover:border-white border border-transparent p-1 rounded cursor-pointer ml-1"
//               onClick={goHome}
//             >
//               {/* Amazon Logo Mock */}
//               <span className="text-2xl font-bold tracking-tighter mt-1 flex items-baseline">
//                 amazon
//                 <span className="text-[#ff9900] -ml-1 text-3xl leading-none">.</span>
//               </span>
//             </div>
//           </div>
          
//           {/* Mobile Right Icons */}
//           <div className="flex sm:hidden items-center gap-2">
//              <div className="flex items-center cursor-pointer">
//               <span className="font-bold">FR</span>
//             </div>
//             <div className="flex items-center p-2 relative cursor-pointer">
//               <ShoppingCart size={24} />
//               <span className="absolute top-0 right-0 bg-[#f08804] text-[#131921] font-bold rounded-full h-5 w-5 flex items-center justify-center text-xs">
//                 0
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Location (Desktop) */}
//         <div 
//           className="hidden md:flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer"
//           onClick={() => setIsLocationModalOpen(true)}
//         >
//           <span className="text-gray-300 text-xs ml-4">Livrer à</span>
//           <div className="flex items-center font-bold text-sm">
//             <MapPin size={16} className="mr-1" />
//             Congo, la Répub...
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div className="flex-1 flex w-full sm:w-auto mt-2 sm:mt-0 rounded-md overflow-hidden h-10 border-2 border-transparent focus-within:border-[#f08804]">
//           <select 
//             className="bg-gray-100 text-black text-xs px-2 border-r border-gray-300 outline-none hidden md:block cursor-pointer hover:bg-gray-200 w-16"
//             value={selectedCategory}
//             onChange={(e) => setSelectedCategory(e.target.value)}
//           >
//             <option value="Toutes">Toutes</option>
//             {categories.map((c, i) => <option key={i} value={c}>{c}</option>)}
//           </select>
//           <input 
//             type="text" 
//             placeholder="Rechercher sur Amazon"
//             className="flex-1 px-3 text-black outline-none w-full"
//             value={searchQuery}
//             onChange={handleSearch}
//           />
//           <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 flex items-center justify-center text-black cursor-pointer transition-colors">
//             <Search size={20} />
//           </button>
//         </div>

//         {/* Desktop Right Side Nav */}
//         <div className="hidden sm:flex items-center gap-1 text-sm">
//           {/* Language */}
//           <div className="flex items-center font-bold hover:border-white border border-transparent p-2 rounded cursor-pointer">
//             <Globe size={16} className="mr-1 text-gray-300" />
//             FR <ChevronDown size={12} className="ml-1 text-gray-400" />
//           </div>

//           {/* Account */}
//           <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight">
//             <span className="text-xs">Bonjour, connectez-vous</span>
//             <span className="font-bold flex items-center">Comptes et listes <ChevronDown size={12} className="ml-1 text-gray-400" /></span>
//           </div>

//           {/* Orders */}
//           <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight hidden lg:flex">
//             <span className="text-xs">Retours</span>
//             <span className="font-bold">& Commandes</span>
//           </div>

//           {/* Cart */}
//           <div className="flex items-center hover:border-white border border-transparent p-2 rounded cursor-pointer font-bold relative group">
//             <div className="relative flex items-center">
//                <ShoppingCart size={32} className="text-white" />
//                <span className="absolute top-[-5px] left-[13px] text-[#f08804] font-bold text-base bg-[#131921] px-1 rounded">0</span>
//             </div>
//             <span className="mt-4 hidden md:block">Panier</span>
//           </div>
//         </div>
//       </header>

//       {/* HEADER BOTTOM NAV */}
//       <nav className="bg-[#232f3e] text-white text-sm flex items-center px-2 py-1 overflow-x-auto whitespace-nowrap hide-scrollbar">
//         <div 
//           className="flex items-center gap-1 hover:border-white border border-transparent p-1 rounded cursor-pointer font-bold mr-2"
//           onClick={() => setIsSidebarOpen(true)}
//         >
//           <Menu size={20} /> Toutes
//         </div>
//         {[
//           "Ventes Flash", "Service Client", "Cartes cadeaux", 
//           "Vendre", "Amazon Basics", "Cuisine et Maison", "Informatique"
//         ].map((item, idx) => (
//           <div key={idx} className="hover:border-white border border-transparent p-1 rounded cursor-pointer mx-1">
//             {item}
//           </div>
//         ))}
//       </nav>

//       {/* MAIN CONTENT AREA */}
//       <main className="flex-1 w-full max-w-[1500px] mx-auto relative pb-10">
        
//         {/* CONDITIONAL RENDERING BASED ON STATE */}
        
//         {/* VIEW 1: SEARCH RESULTS */}
//         {currentView === 'search' && (
//           <div className="p-4 bg-white min-h-screen">
//             <p className="text-sm text-gray-600 mb-4 font-medium">1-{filteredProducts.length} sur plus de 100 000 résultats pour <span className="text-[#c45500] font-bold">"{searchQuery}"</span></p>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               {filteredProducts.length > 0 ? (
//                 filteredProducts.map(product => (
//                   <div key={product.id} className="border p-4 rounded hover:shadow-lg transition-shadow bg-white flex flex-col group cursor-pointer" onClick={() => navigateToProduct(product)}>
//                     <div className="h-48 w-full mb-4 overflow-hidden flex items-center justify-center bg-gray-50">
//                       <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
//                     </div>
//                     <h2 className="text-base font-medium line-clamp-2 text-gray-900 group-hover:text-[#c45500]">{product.title}</h2>
//                     <StarRating rating={product.rating} reviews={product.reviews} />
//                     <div className="mt-2 flex items-baseline gap-1">
//                       <span className="text-xs align-top">$</span>
//                       <span className="text-2xl font-semibold">{Math.floor(product.price)}</span>
//                       <span className="text-xs align-top">{(product.price % 1).toFixed(2).substring(2)}</span>
//                     </div>
//                     <p className="text-xs text-gray-500 mt-1">Livraison GRATUITE pour les premières commandes</p>
//                   </div>
//                 ))
//               ) : (
//                 <div className="col-span-full py-10 text-center text-gray-500">
//                   Aucun résultat trouvé pour "{searchQuery}". Essayez de vérifier l'orthographe ou utilisez des termes plus génériques.
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {/* VIEW 2: PRODUCT DETAILS */}
//         {currentView === 'product' && selectedProduct && (
//           <div className="bg-white p-4 min-h-screen">
//             <button onClick={() => setCurrentView('home')} className="mb-4 text-sm text-gray-600 hover:text-black flex items-center group">
//               <ArrowLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" /> Retour aux résultats
//             </button>
//             <div className="flex flex-col md:flex-row gap-8">
//               {/* Product Image */}
//               <div className="w-full md:w-1/2 lg:w-2/5 flex justify-center sticky top-24 h-max">
//                 <img src={selectedProduct.image} alt={selectedProduct.title} className="max-h-[500px] object-contain cursor-zoom-in" />
//               </div>
              
//               {/* Product Info */}
//               <div className="w-full md:w-1/2 lg:w-3/5">
//                 <div className="text-sm text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer mb-1">
//                   Visiter la boutique {selectedProduct.category}
//                 </div>
//                 <h1 className="text-2xl font-medium leading-tight text-gray-900">{selectedProduct.title}</h1>
//                 <div className="border-b pb-3 mb-3 border-gray-200">
//                   <StarRating rating={selectedProduct.rating} reviews={selectedProduct.reviews} />
//                 </div>
                
//                 <div className="mb-4">
//                   <span className="text-red-600 text-lg mr-2">-15%</span>
//                   <span className="text-3xl font-semibold">${selectedProduct.price}</span>
//                   <p className="text-xs text-gray-500 mt-1">Les prix incluent la TVA.</p>
//                 </div>
                
//                 <div className="mb-6 space-y-2 text-sm text-gray-800">
//                   <p><span className="font-bold">Marque:</span> Générique</p>
//                   <p><span className="font-bold">Couleur:</span> Noir / Standard</p>
//                   <p><span className="font-bold">Disponibilité:</span> <span className="text-green-700 font-bold">En stock.</span></p>
//                 </div>

//                 <div className="space-y-3">
//                   <h3 className="font-bold text-base">À propos de cet article</h3>
//                   <ul className="list-disc pl-5 text-sm space-y-1 text-gray-800">
//                     <li>Design de haute qualité pour une durabilité maximale.</li>
//                     <li>Parfait pour une utilisation quotidienne ou professionnelle.</li>
//                     <li>Léger, ergonomique et facile à transporter.</li>
//                     <li>Garantie de satisfaction à 100%.</li>
//                   </ul>
//                 </div>

//                 {/* Add to Cart box (Mobile mainly, desktop usually has it on the right) */}
//                 <div className="mt-8 border border-gray-300 rounded-lg p-4 shadow-sm w-full md:w-72 bg-gray-50">
//                   <p className="text-xl font-semibold mb-2">${selectedProduct.price}</p>
//                   <p className="text-sm mb-4"><span className="text-green-700 font-bold">En Stock.</span></p>
//                   <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-sm py-2 rounded-full shadow-sm mb-2 font-medium">
//                     Ajouter au panier
//                   </button>
//                   <button className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-sm py-2 rounded-full shadow-sm font-medium">
//                     Acheter cet article
//                   </button>
//                   <div className="mt-4 text-xs text-gray-500 flex items-center justify-center gap-1">
//                      <span className="text-gray-400">Transaction sécurisée</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* VIEW 3: HOME PAGE */}
//         {currentView === 'home' && (
//           <>
//             {/* Hero Carousel (Static image for clone) */}
//             <div className="relative">
//               <div className="w-full h-[250px] sm:h-[350px] md:h-[600px] overflow-hidden bg-[#84A9AC]">
//                  {/* Simulated Hero Banner matching the screenshot style */}
//                  <div className="absolute inset-0 bg-gradient-to-r from-[#d9e8e6] to-[#e8c0c8] flex flex-col md:flex-row items-center justify-between px-10">
//                     <div className="z-10 pt-10 md:pt-0 max-w-md">
//                       <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-2">Explore Mother's<br/>Day deals</h1>
//                     </div>
//                     <img 
//                       src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000" 
//                       alt="Hero" 
//                       className="absolute right-0 bottom-0 h-full object-cover w-full md:w-2/3 opacity-80 mix-blend-multiply" 
//                       style={{maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)'}}
//                     />
//                  </div>
//                  {/* Gradient to blend with background */}
//                  <div className="absolute bottom-0 w-full h-32 md:h-64 bg-gradient-to-t from-[#e3e6e6] to-transparent z-10"></div>
//               </div>

//               {/* Grid Cards (Overlapping Hero) */}
//               <div className="relative z-20 -mt-20 md:-mt-80 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                
//                 {/* Card 1: Vêtements à prix réduits */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm z-20">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900 line-clamp-1">Achetez des vêtements à prix réduits</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=200" alt="Jeans" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Jeans à moins de 50 $</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200" alt="Hauts" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Hauts à moins de 25 $</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200" alt="Robes" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Robes à moins de 30 $</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200" alt="Chaussures" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Chaussures à moins de 50 $</p>
//                     </div>
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Voir toutes les offres</a>
//                 </div>

//                 {/* Card 2: Nouveaux arrivages maison */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm z-20">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2">Nouveaux arrivages de maisons à moins de 50 $</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                          <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=200" alt="Cuisine" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Cuisine et salle à manger</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=200" alt="Outils" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Amélioration de l'habitat</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=200" alt="Décor" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Décor</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F7F7F7] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1522771731535-6eaa83cb356f?w=200" alt="Linge" className="object-contain w-full h-full group-hover:scale-105 transition-transform" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Linge de lit et de bain</p>
//                     </div>
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Découvrez les dernières nouveautés</a>
//                 </div>

//                 {/* Card 3: Cadeaux maman */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm z-20">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900 line-clamp-1">Trouvez des cadeaux pour maman</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F0EDEE] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1604176354204-9268737828e4?w=200" alt="Vêtements" className="object-contain w-full h-full group-hover:scale-105 transition-transform mix-blend-multiply" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Vêtements</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F0EDEE] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=200" alt="Chaussures" className="object-contain w-full h-full group-hover:scale-105 transition-transform mix-blend-multiply" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Chaussures</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F0EDEE] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200" alt="Bijoux" className="object-contain w-full h-full group-hover:scale-105 transition-transform mix-blend-multiply" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Bijoux</p>
//                     </div>
//                     <div className="cursor-pointer group">
//                       <div className="bg-[#F0EDEE] p-2 aspect-square flex items-center justify-center">
//                         <img src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=200" alt="Sacs" className="object-contain w-full h-full group-hover:scale-105 transition-transform mix-blend-multiply" />
//                       </div>
//                       <p className="text-xs mt-1 text-gray-800">Sacs à main</p>
//                     </div>
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Shop Mother's Day gifts</a>
//                 </div>

//                 {/* Card 4: Single Item Sign In */}
//                 <div className="bg-white p-5 flex flex-col shadow-sm z-20">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900">Connectez-vous pour une meilleure expérience</h2>
//                   <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] py-2 rounded-full font-medium shadow-sm mb-4">
//                     Se connecter en toute sécurité
//                   </button>
//                   <div className="mt-auto hidden lg:block">
//                      <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400" alt="Promo" className="w-full h-40 object-cover mt-4" />
//                   </div>
//                 </div>

//               </div>

//               {/* Row 2 of Cards */}
//               <div className="px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
//                 {/* Jouets */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900">Des jouets pour tous les âges</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                     <div className="cursor-pointer group bg-[#6dd5ed] p-2 aspect-square flex items-center justify-center relative overflow-hidden">
//                       <span className="absolute bottom-1 text-xs font-bold bg-white/80 px-1">Ride on's</span>
//                       <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200" alt="Toys" className="object-contain w-3/4 h-3/4 group-hover:scale-110 transition-transform mix-blend-multiply" />
//                     </div>
//                      <div className="cursor-pointer group bg-[#a8ff78] p-2 aspect-square flex items-center justify-center relative overflow-hidden">
//                       <span className="absolute bottom-1 text-xs font-bold bg-white/80 px-1 text-center">Bâtiment et construction</span>
//                       <img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=200" alt="Toys" className="object-contain w-3/4 h-3/4 group-hover:scale-110 transition-transform mix-blend-multiply" />
//                     </div>
//                     <div className="cursor-pointer group bg-[#ff9a9e] p-2 aspect-square flex items-center justify-center relative overflow-hidden">
//                       <span className="absolute bottom-1 text-xs font-bold bg-white/80 px-1 text-center leading-tight">Poupées et maisons</span>
//                       <img src="https://images.unsplash.com/photo-1558066191-d3a95ab47b85?w=200" alt="Toys" className="object-contain w-3/4 h-3/4 group-hover:scale-110 transition-transform mix-blend-multiply" />
//                     </div>
//                     <div className="cursor-pointer group bg-[#fecfef] p-2 aspect-square flex items-center justify-center relative overflow-hidden">
//                       <span className="absolute bottom-1 text-xs font-bold bg-white/80 px-1">Piscines</span>
//                       <img src="https://images.unsplash.com/photo-1534346917631-0d297a7e800c?w=200" alt="Toys" className="object-contain w-3/4 h-3/4 group-hover:scale-110 transition-transform mix-blend-multiply" />
//                     </div>
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Voir tout</a>
//                 </div>

//                 {/* Forme */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900">Préparez-vous à vous mettre en forme</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                      {[{n: "Vêtements", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200"}, 
//                        {n: "Traqueurs", img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?w=200"}, 
//                        {n: "Équipement", img: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=200"}, 
//                        {n: "Offres", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200"}].map((item, idx) => (
//                       <div key={idx} className="cursor-pointer group">
//                         <div className="bg-[#f0f2f2] p-2 aspect-square flex items-center justify-center relative">
//                            {/* Add diagonal yellow stripe styling to match screenshot */}
//                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#ffd814] to-transparent opacity-20"></div>
//                            <img src={item.img} alt={item.n} className="object-contain w-3/4 h-3/4 group-hover:scale-105 transition-transform mix-blend-multiply relative z-10" />
//                         </div>
//                         <p className="text-xs mt-1 text-gray-800">{item.n}</p>
//                       </div>
//                      ))}
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Découvrez-en plus</a>
//                 </div>
                
//                 {/* Voyage */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2">Les indispensables de voyage les plus appréciés</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                      {[{n: "sacs à dos", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200"}, 
//                        {n: "Valises", img: "https://images.unsplash.com/photo-1565026057447-bc90a3dce187?w=200"}, 
//                        {n: "Accessoires", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=200"}, 
//                        {n: "Sacs à main", img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=200"}].map((item, idx) => (
//                       <div key={idx} className="cursor-pointer group">
//                         <div className="bg-[#d5e1df] p-2 aspect-square flex items-center justify-center">
//                            <img src={item.img} alt={item.n} className="object-contain w-3/4 h-3/4 group-hover:scale-105 transition-transform mix-blend-multiply" />
//                         </div>
//                         <p className="text-xs mt-1 text-gray-800">{item.n}</p>
//                       </div>
//                      ))}
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Découvrez-en plus</a>
//                 </div>

//                 {/* Beauté */}
//                 <div className="bg-white p-5 flex flex-col justify-between shadow-sm">
//                   <h2 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2">Améliorez votre routine beauté</h2>
//                   <div className="grid grid-cols-2 gap-2 mb-4">
//                      {[{n: "Se maquiller", img: "https://images.unsplash.com/photo-1512496015851-a1fb82bc7190?w=200"}, 
//                        {n: "pinceaux", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200"}, 
//                        {n: "Éponges", img: "https://images.unsplash.com/photo-1627914436894-67d983411a01?w=200"}, 
//                        {n: "Miroirs", img: "https://images.unsplash.com/photo-1620121478247-ec786f9be423?w=200"}].map((item, idx) => (
//                       <div key={idx} className="cursor-pointer group">
//                         <div className="bg-[#ffebef] p-2 aspect-square flex items-center justify-center">
//                            <img src={item.img} alt={item.n} className="object-contain w-3/4 h-3/4 group-hover:scale-105 transition-transform mix-blend-multiply" />
//                         </div>
//                         <p className="text-xs mt-1 text-gray-800">{item.n}</p>
//                       </div>
//                      ))}
//                   </div>
//                   <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500]">Voir plus</a>
//                 </div>
//               </div>

//               {/* Horizontal Scroll / Carousel section */}
//               <div className="mt-8 px-4">
//                 <div className="bg-white p-5 shadow-sm">
//                   <div className="flex justify-between items-center mb-4">
//                     <h2 className="text-xl font-bold text-gray-900">Meilleures ventes de vêtements, chaussures et bijoux</h2>
//                     <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#c45500] hidden sm:block">Explorez davantage</a>
//                   </div>
                  
//                   <div className="relative flex items-center group">
//                     <button className="absolute left-0 z-10 bg-white/90 shadow rounded-r h-24 w-10 flex items-center justify-center border border-gray-200 hidden group-hover:flex">
//                       <ChevronLeft size={24} />
//                     </button>
//                     <div className="flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth py-2 px-1">
//                       {[1,2,3,4,5,6,7,8].map((item) => (
//                         <div key={item} className="flex-shrink-0 cursor-pointer w-40" onClick={() => navigateToProduct(mockProducts[0])}>
//                           <img 
//                             src={mockProducts[item % mockProducts.length].image} 
//                             alt="Product" 
//                             className="w-full h-40 object-contain hover:scale-105 transition-transform mix-blend-multiply bg-gray-50" 
//                           />
//                         </div>
//                       ))}
//                     </div>
//                     <button className="absolute right-0 z-10 bg-white/90 shadow rounded-l h-24 w-10 flex items-center justify-center border border-gray-200 hidden group-hover:flex">
//                       <ChevronRight size={24} />
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Customers also viewed Carousel */}
//               <div className="mt-8 px-4">
//                 <div className="bg-white p-5 shadow-sm">
//                   <h2 className="text-xl font-bold text-gray-900 mb-4">Articles liés à ceux que vous avez consultés</h2>
//                   <div className="relative flex items-center group">
//                      <button className="absolute left-0 z-10 bg-white/90 shadow rounded-r h-24 w-10 flex items-center justify-center border border-gray-200 hidden group-hover:flex">
//                       <ChevronLeft size={24} />
//                     </button>
//                     <div className="flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth py-2 px-1">
//                       {mockProducts.map((prod, idx) => (
//                          <div key={idx} className="flex-shrink-0 w-48 cursor-pointer flex flex-col group/item" onClick={() => navigateToProduct(prod)}>
//                            <div className="h-40 w-full mb-2 flex items-center justify-center bg-gray-50 p-2">
//                               <img src={prod.image} alt={prod.title} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover/item:scale-105 transition-transform"/>
//                            </div>
//                            <h3 className="text-[#007185] group-hover/item:text-[#c45500] text-sm line-clamp-2 hover:underline">{prod.title}</h3>
//                            <StarRating rating={prod.rating} reviews={prod.reviews} />
//                            <p className="text-[#B12704] mt-1 font-bold">${prod.price.toFixed(2)}</p>
//                            <p className="text-xs text-gray-500">Livraison GRATUITE</p>
//                          </div>
//                       ))}
//                     </div>
//                     <button className="absolute right-0 z-10 bg-white/90 shadow rounded-l h-24 w-10 flex items-center justify-center border border-gray-200 hidden group-hover:flex">
//                       <ChevronRight size={24} />
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Sign in Prompt Bottom */}
//               <div className="bg-white mt-8 border-y border-gray-200 py-8 flex flex-col items-center justify-center">
//                  <p className="text-sm font-medium mb-1">Voir les recommandations personnalisées</p>
//                  <button className="bg-[#ffd814] hover:bg-[#f7ca00] text-black w-full max-w-xs py-2 rounded-lg font-bold border border-[#fcd200] shadow-sm">
//                    Se connecter
//                  </button>
//                  <p className="text-xs mt-2">Nouveau client ? <a href="#" className="text-[#007185] hover:text-[#c45500] hover:underline">Commencez ici.</a></p>
//               </div>

//             </div>
//           </>
//         )}
//       </main>

//       {/* FOOTER */}
//       <footer className="mt-auto">
//         {/* Back to top */}
//         <div 
//           className="bg-[#37475a] hover:bg-[#485769] text-white text-center py-4 cursor-pointer text-sm font-medium transition-colors"
//           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//         >
//           Retour en haut de page
//         </div>

//         {/* Links Area */}
//         <div className="bg-[#232f3e] text-white py-10 px-4 md:px-10 lg:px-20 border-b border-gray-700">
//           <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
//             <div>
//               <h3 className="font-bold text-base mb-3">Apprenez à nous connaître</h3>
//               <ul className="space-y-2 text-sm text-[#DDD] ">
//                 <li className="hover:underline cursor-pointer">Carrières</li>
//                 <li className="hover:underline cursor-pointer">Blog</li>
//                 <li className="hover:underline cursor-pointer">À propos d'Amazon</li>
//                 <li className="hover:underline cursor-pointer">Relations avec les investisseurs</li>
//                 <li className="hover:underline cursor-pointer">Appareils Amazon</li>
//                 <li className="hover:underline cursor-pointer">Amazon Science</li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold text-base mb-3">Gagnez de l'argent avec nous</h3>
//               <ul className="space-y-2 text-sm text-[#DDD]">
//                 <li className="hover:underline cursor-pointer">Vendez des produits sur Amazon</li>
//                 <li className="hover:underline cursor-pointer">Vendre sur Amazon Business</li>
//                 <li className="hover:underline cursor-pointer">Vendez des applications sur Amazon</li>
//                 <li className="hover:underline cursor-pointer">Devenez affilié</li>
//                 <li className="hover:underline cursor-pointer">Faites la promotion de vos produits</li>
//                 <li className="hover:underline cursor-pointer">Autopubliez avec nous</li>
//                 <li className="hover:underline cursor-pointer">Hébergez un hub Amazon</li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold text-base mb-3">Produits de paiement Amazon</h3>
//               <ul className="space-y-2 text-sm text-[#DDD]">
//                 <li className="hover:underline cursor-pointer">Carte de visite Amazon</li>
//                 <li className="hover:underline cursor-pointer">Achetez avec vos points</li>
//                 <li className="hover:underline cursor-pointer">Rechargez votre solde</li>
//                 <li className="hover:underline cursor-pointer">Convertisseur de devises Amazon</li>
//               </ul>
//             </div>
//             <div>
//               <h3 className="font-bold text-base mb-3">Laissez-nous vous aider</h3>
//               <ul className="space-y-2 text-sm text-[#DDD]">
//                 <li className="hover:underline cursor-pointer">Amazon et la COVID-19</li>
//                 <li className="hover:underline cursor-pointer">Votre compte</li>
//                 <li className="hover:underline cursor-pointer">Vos commandes</li>
//                 <li className="hover:underline cursor-pointer">Tarifs et politiques d'expédition</li>
//                 <li className="hover:underline cursor-pointer">Retours et échanges</li>
//                 <li className="hover:underline cursor-pointer">Gérez votre contenu et vos appareils</li>
//                 <li className="hover:underline cursor-pointer">Aide</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Footer Bottom Setup (Language, Currency, etc.) */}
//         <div className="bg-[#131921] py-8 flex flex-col items-center">
//           <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
//             <div className="text-2xl font-bold tracking-tighter text-white flex items-baseline mr-8 cursor-pointer" onClick={goHome}>
//               amazon<span className="text-[#ff9900] -ml-1 text-3xl leading-none">.</span>
//             </div>
//             <div className="flex gap-2 text-sm text-[#DDD]">
//               <button className="border border-gray-500 rounded px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors">
//                 <Globe size={16} /> Anglais
//               </button>
//               <button className="border border-gray-500 rounded px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors">
//                 <span className="font-bold">$</span> USD - Dollar américain
//               </button>
//               <button className="border border-gray-500 rounded px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors">
//                 États-Unis
//               </button>
//             </div>
//           </div>
          
//           <div className="text-xs text-[#DDD] text-center space-x-4">
//             <a href="#" className="hover:underline">Conditions d'utilisation</a>
//             <a href="#" className="hover:underline">Déclaration de confidentialité</a>
//             <a href="#" className="hover:underline">Vos choix en matière de confidentialité</a>
//           </div>
//           <div className="text-xs text-[#DDD] mt-2 text-center">
//             © 1996-2026, Amazon.com, Inc. ou ses filiales. Clone par IA.
//           </div>
//         </div>
//       </footer>

//       {/* --- MODALS & SIDEBARS OVERLAYS --- */}
      
//       {/* Sidebar (Menu Hamburger) */}
//       {isSidebarOpen && (
//         <div className="fixed inset-0 z-50 flex">
//           {/* Overlay */}
//           <div 
//             className="absolute inset-0 bg-black/70 transition-opacity"
//             onClick={() => setIsSidebarOpen(false)}
//           ></div>
          
//           {/* Sidebar Content */}
//           <div className="relative w-[365px] max-w-[80%] bg-white h-full shadow-2xl flex flex-col z-50 transform transition-transform animate-slideRight">
            
//             {/* Sidebar Header */}
//             <div className="bg-[#232f3e] text-white p-4 flex items-center text-xl font-bold">
//               <User size={28} className="mr-2" />
//               Bonjour, connectez-vous
//             </div>
            
//             {/* Sidebar Scrollable Links */}
//             <div className="overflow-y-auto flex-1 text-sm text-gray-800">
              
//               <div className="py-4 border-b">
//                 <h3 className="font-bold px-8 mb-2 text-lg text-gray-900">Contenu et appareils numériques</h3>
//                 <ul className="space-y-1">
//                   {["Prime Video", "Amazon Music", "Liseuses et livres Kindle", "Amazon Appstore"].map((item, i) => (
//                     <li key={i} className="px-8 py-3 hover:bg-gray-200 cursor-pointer flex justify-between items-center transition-colors">
//                       {item} <ChevronRight size={16} className="text-gray-400" />
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="py-4 border-b">
//                 <h3 className="font-bold px-8 mb-2 text-lg text-gray-900">Magasiner par rayon</h3>
//                 <ul className="space-y-1">
//                   {["Électronique", "Ordinateurs", "Maison intelligente", "Arts et artisanat"].map((item, i) => (
//                     <li key={i} className="px-8 py-3 hover:bg-gray-200 cursor-pointer flex justify-between items-center transition-colors">
//                       {item} <ChevronRight size={16} className="text-gray-400" />
//                     </li>
//                   ))}
//                   <li className="px-8 py-3 hover:bg-gray-200 cursor-pointer flex items-center transition-colors text-gray-500">
//                     Voir tout <ChevronDown size={16} className="ml-2" />
//                   </li>
//                 </ul>
//               </div>

//               <div className="py-4">
//                 <h3 className="font-bold px-8 mb-2 text-lg text-gray-900">Programmes et fonctionnalités</h3>
//                 <ul className="space-y-1">
//                   {["Cartes-cadeaux", "Magasiner par centres d'intérêt", "Amazon Live"].map((item, i) => (
//                     <li key={i} className="px-8 py-3 hover:bg-gray-200 cursor-pointer flex justify-between items-center transition-colors">
//                       {item} <ChevronRight size={16} className="text-gray-400" />
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//             </div>

//             {/* Close Button (Outside sidebar) */}
//             <button 
//               className="absolute top-4 -right-12 text-white hover:text-gray-300"
//               onClick={() => setIsSidebarOpen(false)}
//             >
//               <X size={32} />
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Location Modal */}
//       {isLocationModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-black/60" onClick={() => setIsLocationModalOpen(false)}></div>
//           <div className="bg-white rounded-lg w-full max-w-sm z-50 shadow-2xl overflow-hidden flex flex-col relative">
//             <div className="bg-gray-100 p-4 font-bold border-b text-gray-800 flex justify-between items-center">
//               Choose your location
//             </div>
//             <div className="p-4 flex flex-col space-y-4 text-sm">
//               <p className="text-gray-600 text-xs">Delivery options and delivery speeds may vary for different locations</p>
              
//               <button className="bg-[#ffd814] hover:bg-[#f7ca00] text-black w-full py-2 rounded-lg shadow-sm border border-[#fcd200]">
//                 Sign in to see your addresses
//               </button>
              
//               <div className="flex items-center text-gray-400 text-xs my-2 before:flex-1 before:border-t before:border-gray-300 before:mr-2 after:flex-1 after:border-t after:border-gray-300 after:ml-2">
//                 or enter a US zip code
//               </div>

//               <div className="flex gap-2">
//                 <input type="text" className="border rounded flex-1 px-2 py-1 outline-none focus:border-orange-400 focus:shadow-[0_0_3px_rgba(228,121,17,0.5)]" />
//                 <button className="border border-gray-400 rounded px-4 py-1 hover:bg-gray-50 shadow-sm">Apply</button>
//               </div>

//               <div className="flex items-center text-gray-400 text-xs my-2 before:flex-1 before:border-t before:border-gray-300 before:mr-2 after:flex-1 after:border-t after:border-gray-300 after:ml-2">
//                 or ship outside the US
//               </div>

//               <select className="border rounded w-full px-2 py-2 outline-none focus:border-orange-400 bg-gray-100 cursor-pointer">
//                 <option>Congo, The Democratic Republic of the</option>
//                 <option>France</option>
//                 <option>Canada</option>
//               </select>

//               <div className="flex justify-end mt-4">
//                  <button 
//                   className="bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 rounded-lg shadow-sm border border-[#fcd200] font-medium"
//                   onClick={() => setIsLocationModalOpen(false)}
//                  >
//                    Fait
//                  </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Basic Global CSS via style tag for custom utilities (like hide-scrollbar and animations) */}
//       <style dangerouslySetInnerHTML={{__html: `
//         .hide-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//         .hide-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//         @keyframes slideRight {
//           from { transform: translateX(-100%); }
//           to { transform: translateX(0); }
//         }
//         .animate-slideRight {
//           animation: slideRight 0.3s ease-out forwards;
//         }
//       `}} />
//     </div>
//   );
// }