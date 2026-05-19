import React from 'react';
import { Trash2, CheckCircle2, ShoppingBag, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';

export default function Cart({ cartItems, cartTotalItems, cartTotalPrice, updateCartQty, removeFromCart, navigateTo }) {
  
  // Formatage du prix global pour dissocier les décimales
  const priceParts = Number(cartTotalPrice || 0).toFixed(2).split('.');
  const totalDollars = priceParts[0];
  const totalCents = priceParts[1];

  return (
    <div className="bg-[#eaeded] min-h-screen py-6 px-4 md:px-8 font-sans antialiased text-black">
      <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row gap-6 items-start">

        {/* ================= COLONNE DE GAUCHE : LISTE DES ARTICLES ================= */}
        <div className="flex-1 bg-white p-6 shadow-xs rounded-sm border border-gray-200">
          <div className="flex justify-between items-baseline border-b border-gray-200 pb-3 mb-5">
            <h1 className="text-2xl font-semibold text-gray-900">Votre Panier d'Achats</h1>
            <span className="text-xs font-bold text-gray-500 hidden sm:inline">Prix</span>
          </div>

          {cartItems.length === 0 ? (
            // Écran panier vide stylisé
            <div className="py-16 text-center space-y-4 animate-in fade-in duration-200">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mx-auto">
                <ShoppingBag size={28} />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-gray-900">Votre panier Goobol est vide.</h2>
                <p className="text-xs text-gray-400 max-w-xs mx-auto leading-normal">
                  Explorez notre catalogue pour équiper votre maison, votre bureau ou votre structure énergétique à Goma.
                </p>
              </div>
              <button 
                onClick={() => navigateTo('home')} 
                className="inline-flex items-center gap-1 bg-[#ffd814] hover:bg-[#f7ca00] text-black text-xs font-bold py-2 px-6 rounded-full shadow-xs border border-[#fcd200] transition-colors"
              >
                <ArrowLeft size={14} /> Continuer mes achats
              </button>
            </div>
          ) : (
            // Liste des produits dans le panier
            <div className="divide-y divide-gray-200">
              {cartItems.map(item => {
                const itemPriceParts = Number(item.price * item.qty).toFixed(2).split('.');
                const itemDollars = itemPriceParts[0];
                const itemCents = itemPriceParts[1];

                return (
                  <div key={item.id} className="py-5 flex flex-col sm:flex-row gap-5 first:pt-0 last:pb-0 animate-in fade-in duration-200">
                    
                    {/* Image du produit */}
                    <div 
                      className="w-full sm:w-36 h-36 bg-gray-50/50 rounded-sm p-2 flex items-center justify-center border border-gray-100 flex-shrink-0 cursor-pointer overflow-hidden group"
                      onClick={() => navigateTo('product', item)}
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="max-h-full object-contain mix-blend-multiply group-hover:scale-102 transition-transform duration-300" 
                      />
                    </div>

                    {/* Détails sémantiques et contrôles */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-4">
                          <h3 
                            className="text-[15px] font-bold text-gray-900 hover:text-[#c45500] hover:underline cursor-pointer line-clamp-2 leading-snug"
                            onClick={() => navigateTo('product', item)}
                          >
                            {item.title}
                          </h3>
                          
                          {/* Prix unitaire global style Amazon */}
                          <div className="text-right shrink-0">
                            <div className="flex items-start text-black font-bold font-mono">
                              <span className="text-[10px] mt-0.5 mr-0.5">$</span>
                              <span className="text-base leading-none">{itemDollars}</span>
                              <span className="text-[10px] mt-0.5 ml-0.5">{itemCents}</span>
                            </div>
                            <span className="text-[10px] text-gray-400 font-bold block mt-0.5">
                              ${Number(item.price).toFixed(2)} / unité
                            </span>
                          </div>
                        </div>

                        {/* Badges de confiance & Livraison */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                          <span className="bg-emerald-50 text-emerald-800 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-emerald-150">
                            En Stock
                          </span>
                          <span className="text-gray-500 text-xs font-semibold flex items-center gap-1">
                            <Truck size={12} className="text-gray-400" /> Disponible à Goma
                          </span>
                        </div>
                      </div>

                      {/* Sélecteur de quantité & Suppression */}
                      <div className="flex items-center gap-6 pt-4 border-t border-gray-50 mt-4 sm:mt-0">
                        
                        {/* Sélecteur +/- */}
                        <div className="flex items-center border border-gray-300 rounded shadow-xs bg-[#f0f2f2] h-7 overflow-hidden">
                          <button 
                            className="px-3 py-1 hover:bg-gray-200 text-black font-bold text-xs select-none transition-colors" 
                            onClick={() => updateCartQty(item.id, item.qty - 1)}
                            type="button"
                          >
                            -
                          </button>
                          <span className="px-4 py-1 bg-white border-x border-gray-300 text-xs font-bold font-mono text-gray-800">
                            {item.qty}
                          </span>
                          <button 
                            className="px-3 py-1 hover:bg-gray-200 text-black font-bold text-xs select-none transition-colors" 
                            onClick={() => updateCartQty(item.id, item.qty + 1)}
                            type="button"
                          >
                            +
                          </button>
                        </div>

                        {/* Lien de suppression */}
                        <button 
                          onClick={() => removeFromCart(item.id)} 
                          className="text-xs text-[#007185] hover:text-[#c45500] hover:underline flex items-center gap-1 font-semibold"
                          type="button"
                        >
                          <Trash2 size={13} /> Supprimer
                        </button>

                      </div>
                    </div>

                  </div>
                );
              })}

              {/* Sous-total récapitulatif bas de liste */}
              <div className="text-right pt-4 border-t text-sm font-semibold text-gray-800">
                Sous-total ({cartTotalItems} {cartTotalItems > 1 ? 'articles' : 'article'}):{' '}
                <span className="text-base font-black text-black font-mono">${Number(cartTotalPrice).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        {/* ================= COLONNE DE DROITE : BOX D'ACHAT (CHECKOUT) ================= */}
        {cartItems.length > 0 && (
          <aside className="w-full lg:w-80 shrink-0 space-y-4">
            <div className="bg-white p-5 shadow-xs border border-gray-200 rounded-sm space-y-4 text-xs font-semibold text-gray-700">
              
              {/* Message d'éligibilité de livraison */}
              <div className="flex gap-2 items-start text-emerald-800 bg-emerald-50 border border-emerald-100 p-3 rounded-sm leading-normal">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <p className="font-semibold text-[11px]">
                  Votre commande est éligible à la livraison standard <span className="font-bold uppercase text-emerald-700">Gratuite</span> à Goma.
                </p>
              </div>

              {/* Sous-total géant */}
              <div className="space-y-1">
                <p className="text-gray-500 font-bold">
                  Sous-total ({cartTotalItems} {cartTotalItems > 1 ? 'articles' : 'article'}) :
                </p>
                <div className="flex items-start text-black">
                  <span className="text-xs font-semibold mt-1 mr-0.5">$</span>
                  <span className="text-3xl font-extrabold leading-none">{totalDollars}</span>
                  <span className="text-xs font-semibold mt-1 ml-0.5">{totalCents}</span>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Bouton d'achat jaune e-commerce */}
              <button 
                onClick={() => navigateTo('login')} 
                className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f0b800] text-black font-semibold py-2.5 rounded-full shadow-xs border border-[#fcd200] transition-colors text-center outline-none text-xs"
                type="button"
              >
                Passer la commande
              </button>

              {/* Sécurité */}
              <div className="flex items-center gap-1.5 justify-center text-[10px] text-gray-400 font-bold uppercase tracking-wider pt-2 border-t">
                <ShieldCheck size={14} className="text-emerald-600" /> Transactions 100% Sécurisées
              </div>

            </div>
          </aside>
        )}

      </div>
    </div>
  );
}