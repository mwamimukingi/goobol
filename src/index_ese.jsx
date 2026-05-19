// import React, { useState } from 'react';
// import { 
//   Search, 
//   MapPin, 
//   ShoppingCart, 
//   Menu, 
//   ChevronDown, 
//   Globe 
// } from 'lucide-react';

// // --- COMPOSANTS DE L'EN-TÊTE ---

// const Header = () => {
//   return (
//     <header className="bg-[#131921] text-white flex flex-col">
//       {/* Top Navbar */}
//       <div className="flex items-center justify-between p-2 lg:px-4 h-[60px]">
        
//         {/* Logo */}
//         <div className="flex items-center hover:border hover:border-white p-1 rounded cursor-pointer mr-2">
//           <span className="text-2xl font-bold tracking-tighter">Goobol<span className="text-[#febd69]">.com</span></span>
//         </div>

//         {/* Location (Adapté à votre région) */}
//         <div className="hidden md:flex items-center hover:border hover:border-white p-1 rounded cursor-pointer mr-4">
//           <MapPin size={18} className="mt-3 mr-1" />
//           <div className="flex flex-col">
//             <span className="text-[#cccccc] text-xs leading-3">Livrer à</span>
//             <span className="text-sm font-bold leading-4">Congo, le Démocrat...</span>
//           </div>
//         </div>

//         {/* Search Bar */}
//         <div className="flex-grow flex h-10 rounded overflow-hidden focus-within:ring-2 focus-within:ring-[#febd69]">
//           <select className="bg-gray-100 text-gray-700 text-xs px-2 border-r border-gray-300 outline-none w-auto max-w-[60px] md:max-w-max hidden sm:block hover:bg-gray-200 cursor-pointer">
//             <option>Tous</option>
//             <option>Informatique</option>
//             <option>Vêtements</option>
//             <option>Cuisine</option>
//           </select>
//           <input 
//             type="text" 
//             placeholder="Rechercher sur Goobol" 
//             className="flex-grow px-3 text-black outline-none"
//           />
//           <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 flex items-center justify-center text-gray-800">
//             <Search size={20} />
//           </button>
//         </div>

//         {/* Right Section (Langue, Compte, Commandes, Panier) */}
//         <div className="flex items-center ml-4 space-x-1">
          
//           {/* Langue */}
//           <div className="hidden lg:flex items-center hover:border hover:border-white p-2 rounded cursor-pointer font-bold text-sm">
//              <Globe size={16} className="mr-1"/> EN <ChevronDown size={14} className="ml-1 text-gray-400" />
//           </div>

//           {/* Compte (Avec simulation de menu déroulant au survol) */}
//           <div className="group relative hidden sm:flex flex-col hover:border hover:border-white p-1 rounded cursor-pointer">
//             <span className="text-xs leading-3">Bonjour, connectez-vous</span>
//             <div className="flex items-center text-sm font-bold leading-4">
//               Comptes et listes <ChevronDown size={14} className="ml-1 text-gray-400" />
//             </div>
//             {/* Dropdown Menu (Caché par défaut, visible au hover) */}
//             <div className="absolute top-full right-0 mt-1 w-96 bg-white text-black p-4 rounded shadow-lg hidden group-hover:block z-50">
//                <div className="text-center mb-4 pb-4 border-b">
//                  <button className="bg-[#ffd814] hover:bg-[#f7ca00] w-full max-w-[200px] py-1.5 rounded-full text-sm font-bold">Se connecter</button>
//                  <p className="text-xs mt-2">Nouveau client ? <a href="#" className="text-blue-600 hover:underline">Commencez ici.</a></p>
//                </div>
//                <div className="flex">
//                  <div className="w-1/2 pr-4 border-r">
//                    <h3 className="font-bold mb-2">Vos listes</h3>
//                    <ul className="text-sm space-y-1 text-gray-600">
//                      <li className="hover:text-orange-500 hover:underline">Créer une liste</li>
//                      <li className="hover:text-orange-500 hover:underline">Trouver une liste ou un registre</li>
//                    </ul>
//                  </div>
//                  <div className="w-1/2 pl-4">
//                    <h3 className="font-bold mb-2">Votre compte</h3>
//                    <ul className="text-sm space-y-1 text-gray-600">
//                      <li className="hover:text-orange-500 hover:underline">Compte</li>
//                      <li className="hover:text-orange-500 hover:underline">Ordres</li>
//                      <li className="hover:text-orange-500 hover:underline">Recommandations</li>
//                    </ul>
//                  </div>
//                </div>
//             </div>
//           </div>

//           {/* Commandes */}
//           <div className="hidden lg:flex flex-col hover:border hover:border-white p-1 rounded cursor-pointer">
//             <span className="text-xs leading-3">Retours</span>
//             <span className="text-sm font-bold leading-4">et commandes</span>
//           </div>

//           {/* Panier */}
//           <div className="flex items-center hover:border hover:border-white p-1 rounded cursor-pointer">
//             <div className="relative flex items-center">
//               <span className="absolute top-0 left-3 text-[#f08804] font-bold text-sm">0</span>
//               <ShoppingCart size={32} />
//             </div>
//             <span className="hidden sm:block text-sm font-bold mt-3 ml-1">Chariot</span>
//           </div>
//         </div>

//       </div>

//       {/* Sub Navbar */}
//       <div className="bg-[#232f3e] flex items-center px-2 py-1 text-sm overflow-x-auto whitespace-nowrap">
//         <div className="flex items-center hover:border hover:border-white px-2 py-1 rounded cursor-pointer font-bold">
//           <Menu size={20} className="mr-1" /> Tous
//         </div>
//         {['Offres du jour', 'Service client', 'Cartes-cadeaux', 'Vendre', 'Enregistrement'].map((item) => (
//           <div key={item} className="hover:border hover:border-white px-2 py-1 rounded cursor-pointer">
//             {item}
//           </div>
//         ))}
//       </div>
//     </header>
//   );
// };

// // --- COMPOSANTS DU CORPS DE PAGE ---

// const HeroBanner = () => {
//   return (
//     <div className="relative w-full h-[250px] md:h-[350px] bg-gradient-to-r from-green-100 to-blue-50 flex items-center justify-center overflow-hidden">
//       {/* Simulation d'une image de bannière avec un fond dégradé */}
//       <div className="absolute inset-0 bg-cover bg-center opacity-50" style={{backgroundImage: "url('https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"}}></div>
//       <div className="relative z-10 text-center px-4">
//         <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4 bg-white/70 inline-block p-4 rounded-lg backdrop-blur-sm shadow-sm">
//           Explorez les offres de la <br/> Fête des mères
//         </h1>
//       </div>
//       <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#eaeded] to-transparent"></div>
//     </div>
//   );
// };

// // Carte Grille 2x2
// const GridCard = ({ title, items, linkText }) => {
//   return (
//     <div className="bg-white p-4 flex flex-col h-full relative z-20">
//       <h2 className="text-xl font-bold mb-3">{title}</h2>
//       <div className="grid grid-cols-2 gap-4 flex-grow">
//         {items.map((item, index) => (
//           <div key={index} className="flex flex-col cursor-pointer group">
//             <div className={`w-full h-24 md:h-32 rounded mb-2 ${item.color || 'bg-gray-200'} flex items-center justify-center overflow-hidden`}>
//                {/* Placeholder pour les images des produits */}
//                {item.img ? <img src={item.img} alt={item.label} className="object-cover w-full h-full group-hover:scale-105 transition-transform" /> : <span className="text-gray-400 text-xs">Image</span>}
//             </div>
//             <span className="text-xs text-gray-700">{item.label}</span>
//           </div>
//         ))}
//       </div>
//       <a href="#" className="text-[#007185] hover:text-[#c45500] hover:underline text-sm mt-4 inline-block">{linkText}</a>
//     </div>
//   );
// };

// // Carte Simple (Image complète)
// const SingleCard = ({ title, img, linkText }) => {
//   return (
//     <div className="bg-white p-4 flex flex-col h-full relative z-20">
//       <h2 className="text-xl font-bold mb-3">{title}</h2>
//       <div className="flex-grow flex justify-center items-center cursor-pointer overflow-hidden mb-2">
//          <img src={img} alt={title} className="object-contain h-64 w-full" />
//       </div>
//       <a href="#" className="text-[#007185] hover:text-[#c45500] hover:underline text-sm mt-auto inline-block">{linkText}</a>
//     </div>
//   );
// };

// // Carrousel Horizontal
// const CarouselRow = ({ title, items }) => {
//   return (
//     <div className="bg-white p-4 mt-6 w-full relative z-20">
//       <div className="flex items-baseline space-x-4 mb-4">
//         <h2 className="text-xl font-bold">{title}</h2>
//         <a href="#" className="text-[#007185] hover:text-[#c45500] hover:underline text-sm">Voir plus</a>
//       </div>
//       <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
//         {items.map((item, idx) => (
//           <div key={idx} className="flex-shrink-0 w-40 cursor-pointer group">
//             <div className="h-40 bg-gray-100 mb-2 flex items-center justify-center rounded overflow-hidden">
//                <img src={item.img} alt={`Produit ${idx}`} className="object-contain h-full w-full group-hover:scale-105 transition-transform mix-blend-multiply" />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // --- COMPOSANTS DU PIED DE PAGE ---

// const Footer = () => {
//   return (
//     <footer className="mt-8 bg-[#232f3e] text-white">
//       {/* Back to top */}
//       <div className="bg-[#37475a] hover:bg-[#485769] text-center py-4 cursor-pointer text-sm">
//         Retour en haut de page
//       </div>

//       {/* Main Links */}
//       <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
//         <div>
//           <h3 className="font-bold mb-4">Apprenez à nous connaître</h3>
//           <ul className="space-y-2 text-[#dddddd]">
//             <li className="hover:underline cursor-pointer">Carrières</li>
//             <li className="hover:underline cursor-pointer">Blog</li>
//             <li className="hover:underline cursor-pointer">À propos de Goobol</li>
//             <li className="hover:underline cursor-pointer">Relations investisseurs</li>
//           </ul>
//         </div>
//         <div>
//           <h3 className="font-bold mb-4">Gagnez de l'argent avec nous</h3>
//           <ul className="space-y-2 text-[#dddddd]">
//             <li className="hover:underline cursor-pointer">Vendez sur Goobol</li>
//             <li className="hover:underline cursor-pointer">Devenez affilié</li>
//             <li className="hover:underline cursor-pointer">Hébergez un hub</li>
//           </ul>
//         </div>
//         <div>
//           <h3 className="font-bold mb-4">Moyens de paiement</h3>
//           <ul className="space-y-2 text-[#dddddd]">
//             <li className="hover:underline cursor-pointer">Cartes cadeaux Goobol</li>
//             <li className="hover:underline cursor-pointer">Rechargez votre solde</li>
//             <li className="hover:underline cursor-pointer">Convertisseur de devises</li>
//           </ul>
//         </div>
//         <div>
//           <h3 className="font-bold mb-4">Laissez-nous vous aider</h3>
//           <ul className="space-y-2 text-[#dddddd]">
//             <li className="hover:underline cursor-pointer">Votre compte</li>
//             <li className="hover:underline cursor-pointer">Vos commandes</li>
//             <li className="hover:underline cursor-pointer">Tarifs et expédition</li>
//             <li className="hover:underline cursor-pointer">Retours et remplacements</li>
//             <li className="hover:underline cursor-pointer">Aide</li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="bg-[#131921] py-8 flex flex-col items-center">
//         <div className="flex items-center space-x-4 mb-4">
//           <span className="text-2xl font-bold tracking-tighter">Goobol<span className="text-gray-400">.com</span></span>
          
//           <button className="border border-gray-500 rounded px-3 py-1 flex items-center text-xs hover:border-gray-300">
//             <Globe size={14} className="mr-2"/> Français <ChevronDown size={14} className="ml-2"/>
//           </button>
//           <button className="border border-gray-500 rounded px-3 py-1 flex items-center text-xs hover:border-gray-300">
//             $ USD - Dollar américain
//           </button>
//         </div>
//         <p className="text-xs text-gray-400 text-center">
//           © 2026, Goobol.com, Inc. ou ses sociétés affiliées. Prototype créé avec React.
//         </p>
//       </div>
//     </footer>
//   );
// };

// // --- APPLICATION PRINCIPALE ---

// export default function App() {
//   // Données mockées pour les grilles
//   const pcGamerData = {
//     title: "Préparez-vous pour le jeu",
//     img: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
//     linkText: "Boutique de jeux"
//   };

//   const maisonData = {
//     title: "Nouveaux arrivages maison à moins de 50 $",
//     items: [
//       { label: "Cuisine et salle à manger", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
//       { label: "Amélioration de l'habitat", color: "bg-red-100" },
//       { label: "Décor", color: "bg-yellow-100" },
//       { label: "Linge de lit", color: "bg-blue-100" }
//     ],
//     linkText: "Découvrez les dernières nouveautés"
//   };

//   const vetementsData = {
//     title: "Achetez des vêtements à prix réduits",
//     items: [
//       { label: "Jeans", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
//       { label: "Hauts", color: "bg-purple-100" },
//       { label: "Robes", color: "bg-pink-100" },
//       { label: "Chaussures", color: "bg-orange-100" }
//     ],
//     linkText: "Voir toutes les offres"
//   };

//   const cadeauxData = {
//     title: "Trouvez des cadeaux pour maman",
//     items: [
//       { label: "Vêtements", color: "bg-indigo-100" },
//       { label: "Chaussures", color: "bg-teal-100" },
//       { label: "Bijoux", color: "bg-yellow-50" },
//       { label: "Sacs à main", color: "bg-emerald-100" }
//     ],
//     linkText: "Découvrez nos idées cadeaux"
//   };

//   // Données pour le carrousel
//   const bestSellers = [
//     { img: "https://images.unsplash.com/photo-1596516109370-29001ec8ec36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
//     { img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
//     { img: "https://images.unsplash.com/photo-1560343090-f0409e92791a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
//     { img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
//     { img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
//     { img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
//     { img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" }
//   ];

//   return (
//     <div className="bg-[#eaeded] min-h-screen font-sans">
//       <Header />
      
//       <main className="max-w-[1500px] mx-auto pb-8">
//         <HeroBanner />
        
//         {/* Grille principale avec effet de superposition sur la bannière */}
//         <div className="px-4 -mt-10 md:-mt-48 lg:-mt-64 relative z-20">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <SingleCard {...pcGamerData} />
//             <GridCard {...maisonData} />
//             <GridCard {...vetementsData} />
//             <GridCard {...cadeauxData} />
//           </div>
//         </div>

//         {/* Carrousels d'articles */}
//         <div className="px-4 mt-6">
//           <CarouselRow title="Meilleures ventes de vêtements, chaussures et bijoux" items={bestSellers} />
//           <CarouselRow title="De nouveaux clients internationaux ont acheté" items={[...bestSellers].reverse()} />
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }