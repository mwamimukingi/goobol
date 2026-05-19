import React, { useState, useMemo } from 'react';
import { 
  Search, SlidersHorizontal, Star, ShieldCheck, 
  ArrowUpDown, CheckCircle2, Truck, RefreshCw, ShoppingCart 
} from 'lucide-react';

// Importation certifiée de StarRating depuis src/Home.jsx (H majuscule à la racine de src)
import { StarRating } from '../Home.jsx';

export default function SearchResults({ filteredProducts, selectedCategory, searchQuery, navigateTo, addToCart }) {
  // --- ÉTATS LOCAUX POUR LES FILTRES INTERACTIFS DE RECHERCHE ---
  const [localMaxPrice, setLocalMaxPrice] = useState(2000);
  const [localMinRating, setLocalMinRating] = useState(0);
  const [onlyProSellers, setOnlyProSellers] = useState(false);
  const [sortBy, setSortBy] = useState('meilleurs');

  // --- TRAITEMENT DU FILTRAGE DE LA GRILLE EN TEMPS RÉEL (PRO) ---
  const refinedProducts = useMemo(() => {
    let result = [...filteredProducts];

    // 1. Filtrage par budget glissant
    result = result.filter(p => p.price <= localMaxPrice);

    // 2. Filtrage par évaluation étoilée
    if (localMinRating > 0) {
      result = result.filter(p => (p.rating || 4.5) >= localMinRating);
    }

    // 3. Filtrage exclusif Vendeurs Certifiés Pro
    if (onlyProSellers) {
      result = result.filter(p => p.plan_vendeur === 'pro' || p.badge === 'Boutique Pro Certifiée');
    }

    // 4. Algorithme de tri réactif
    if (sortBy === 'prix-croissant') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'prix-decroissant') {
      result.sort((a, b) => b.price - a.price);
    } else {
      // Tri par défaut : meilleures notes
      result.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
    }

    return result;
  }, [filteredProducts, localMaxPrice, localMinRating, onlyProSellers, sortBy]);

  return (
    <div className="bg-[#eaeded] min-h-screen py-4 px-4 md:px-8 font-sans antialiased text-black">
      <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* ================= BARRE LATÉRALE DE FILTRES STYLE AMAZON ================= */}
        <aside className="w-full lg:w-64 bg-white p-5 border border-gray-200 rounded-sm shadow-xs h-fit space-y-5">
          <div className="flex items-center gap-1.5 pb-3 border-b border-gray-150 text-gray-950">
            <SlidersHorizontal size={16} className="text-gray-600" />
            <span className="text-sm font-bold uppercase tracking-wider">Filtrer</span>
          </div>

          {/* Filtre A : Certification Professionnelle */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Type de vendeur</h3>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-600 hover:text-emerald-700 select-none">
              <input 
                type="checkbox" 
                checked={onlyProSellers} 
                onChange={(e) => setOnlyProSellers(e.target.checked)}
                className="accent-emerald-600 w-4 h-4 rounded-sm border-gray-300"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} className="text-emerald-600" /> Partenaires Certifiés Pro
              </span>
            </label>
          </div>

          {/* Filtre B : Fourchette de prix glissante */}
          <div className="space-y-2 border-t border-gray-100 pt-4">
            <div className="flex justify-between items-baseline text-xs font-bold">
              <span className="uppercase text-gray-400 tracking-wider">Budget Max</span>
              <span className="text-[#007185] font-mono font-black text-sm">${localMaxPrice}</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="2000" 
              step="10"
              value={localMaxPrice} 
              onChange={(e) => setLocalMaxPrice(Number(e.target.value))}
              className="w-full accent-[#e47911] h-1.5 bg-gray-150 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Filtre C : Évaluation par étoiles minimale */}
          <div className="space-y-2 border-t border-gray-100 pt-4">
            <h3 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-2">Avis clients</h3>
            <div className="space-y-1.5">
              {[4, 3, 2].map((num) => (
                <button 
                  key={num}
                  type="button"
                  onClick={() => setLocalMinRating(num)}
                  className={`flex items-center gap-1.5 text-xs text-gray-600 hover:text-[#c45500] font-semibold w-full text-left p-1 rounded-md transition-colors ${localMinRating === num ? 'bg-orange-50/60 text-[#c45500]' : ''}`}
                >
                  <div className="flex text-[#ffa41c]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill={i < num ? "currentColor" : "none"} className={i < num ? "text-[#ffa41c]" : "text-gray-300"} />
                    ))}
                  </div>
                  <span>&amp; plus</span>
                </button>
              ))}
              {localMinRating > 0 && (
                <button 
                  onClick={() => setLocalMinRating(0)}
                  className="text-[10px] font-bold text-[#007185] hover:underline block pt-1"
                >
                  Réinitialiser la note
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* ================= ESPACE D'AFFICHAGE DU CATALOGUE ================= */}
        <div className="flex-1 space-y-4">
          
          {/* Header des résultats de recherche */}
          <div className="bg-white p-4 border border-gray-200 rounded-sm flex flex-col sm:flex-row justify-between items-center gap-3 shadow-xs">
            <p className="text-sm text-gray-700 font-medium">
              1-{refinedProducts.length} résultats sur <span className="font-bold">"{refinedProducts.length}"</span> pour {selectedCategory !== 'Toutes' ? <span className="font-bold text-[#e47911]">{selectedCategory}</span> : "Toutes catégories"}
              {searchQuery && <span> et <span className="text-[#c45500] font-bold">"{searchQuery}"</span></span>}
            </p>

            {/* Tri de la table */}
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 shrink-0">
              <ArrowUpDown size={14} />
              <span className="hidden sm:inline">Trier par :</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border border-gray-200 p-2 text-xs font-bold rounded-sm text-gray-800 cursor-pointer outline-none hover:bg-gray-100 transition-colors"
              >
                <option value="meilleurs">Meilleures notes</option>
                <option value="prix-croissant">Prix : Ordre croissant</option>
                <option value="prix-decroissant">Prix : Ordre décroissant</option>
              </select>
            </div>
          </div>

          {/* Grille responsive des fiches produits style Amazon */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {refinedProducts.length > 0 ? (
              refinedProducts.map(product => {
                // Division du prix (ex: 1999.00 -> dollars=1999, cents=00)
                const priceParts = Number(product.price).toFixed(2).split('.');
                const dollars = priceParts[0];
                const cents = priceParts[1];

                return (
                  <div 
                    key={product.id} 
                    className="bg-white p-4 border border-gray-200 rounded-sm hover:shadow-xl transition-all duration-300 flex flex-col h-[420px] justify-between cursor-pointer relative group transform hover:-translate-y-1"
                    onClick={() => navigateTo('product', product)}
                  >
                    {/* Image du produit avec effet Zoom */}
                    <div className="h-44 w-full mb-3 overflow-hidden flex items-center justify-center bg-gray-50/50 p-2 rounded-sm relative">
                      <img 
                        src={product.image} 
                        alt={product.title} 
                        className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-103 transition-transform duration-500" 
                      />
                      {/* Badge certifié pour les vendeurs Pro */}
                      {(product.plan_vendeur === 'pro' || product.badge === 'Boutique Pro Certifiée') && (
                        <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm">
                          PRO
                        </span>
                      )}
                    </div>

                    {/* Informations textuelles */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block leading-none font-mono">
                          {product.category}
                        </span>
                        <h2 className="text-xs font-semibold line-clamp-2 text-gray-900 group-hover:text-[#c45500] leading-snug">
                          {product.title}
                        </h2>
                        
                        <StarRating rating={product.rating} reviews={product.reviews} />
                        
                        {/* Prix fractionné (Style Amazon) */}
                        <div className="mt-1 flex items-start text-black">
                          <span className="text-[10px] font-bold mt-0.5 mr-0.5">$</span>
                          <span className="text-xl font-black leading-none">{dollars}</span>
                          <span className="text-[10px] font-bold mt-0.5 ml-0.5">{cents}</span>
                        </div>

                        {/* Livraison Express Prime */}
                        <div className="mt-1 flex items-center gap-1 text-[11px]">
                          <span className="bg-[#00a8e1] text-white text-[8px] font-black italic px-1.5 py-0.5 rounded-sm shrink-0">
                            ✓ prime
                          </span>
                          <span className="text-gray-500 font-semibold truncate">Livraison GRATUITE</span>
                        </div>
                        <p className="text-[11px] text-gray-900 font-bold mt-0.5">
                          Disponible <span className="text-emerald-700">dès demain</span> à Goma
                        </p>
                      </div>

                      {/* Bouton d'ajout panier direct avec arrêt de propagation */}
                      <button 
                        className="mt-4 w-full outline-none"
                        onClick={(e) => {
                          e.stopPropagation(); // Empêche l'ouverture de la fiche produit
                          if (addToCart) addToCart(product);
                        }}
                      >
                        <div className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f0b800] text-black text-xs font-bold py-2 rounded-full shadow-xs border border-[#fcd200] transition-colors text-center">
                          Ajouter au panier
                        </div>
                      </button>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="col-span-full bg-white border border-gray-200 py-16 px-4 flex flex-col items-center justify-center text-center rounded-sm">
                <Search size={40} className="text-gray-300 mb-3 animate-pulse" />
                <h3 className="text-base font-bold text-gray-900">Aucun matériel ne correspond à ces critères.</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-xs leading-normal">Essayez d'élargir votre budget maximal ou de désélectionner les filtres actifs.</p>
                <button 
                  onClick={() => { setLocalMaxPrice(2000); setLocalMinRating(0); setOnlyProSellers(false); }} 
                  className="mt-4 text-xs font-bold text-[#007185] hover:text-[#c45500] hover:underline"
                >
                  Réinitialiser tous les filtres
                </button>
              </div>
            )}
          </div>
          
        </div>

      </div>
    </div>
  );
}