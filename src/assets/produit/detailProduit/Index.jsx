import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ShoppingCart, 
  MapPin, 
  Star, 
  ChevronDown, 
  Menu, 
  ArrowUp,
  X,
  CheckCircle2
} from 'lucide-react';

// --- DATA ---
const INITIAL_PRODUCTS = [
  { id: 1, brand: 'Apple', title: 'Apple 2024 MacBook Air 13" avec puce M3 : écran Liquid Retina, 8 Go RAM, 256 Go SSD', price: 2950000, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', rating: 5, reviews: 2541, choice: true, delivery: 'Demain' },
  { id: 2, brand: 'HP', title: 'HP Laptop 15s-fq5000sf, Intel Core i5-1235U, 16 Go RAM, 512 Go SSD, Clavier AZERTY', price: 1450000, img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400', rating: 4, reviews: 842, choice: false, delivery: 'Lundi' },
  { id: 3, brand: 'Dell', title: 'Dell Inspiron 15 3000, 15.6" FHD, Intel Core i3, 8GB RAM, 256GB SSD, Windows 11 Pro', price: 980000, img: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400', rating: 4, reviews: 156, choice: false, delivery: '2 jours' },
  { id: 4, brand: 'Lenovo', title: 'Lenovo IdeaPad Slim 3 Gen 8, Ryzen 5, 16GB RAM, 512GB SSD, Gris Arctique', price: 1200000, img: 'https://images.unsplash.com/photo-1611186871348-b1ec696e523b?w=400', rating: 4, reviews: 320, choice: true, delivery: 'Demain' },
  { id: 5, brand: 'Asus', title: 'Asus Vivobook 16, OLED 4K, Ryzen 7, 16GB RAM, 1TB SSD, Performance Ultime', price: 2100000, img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400', rating: 5, reviews: 98, choice: false, delivery: 'Mercredi' }
];

const BRANDS = ["Apple", "HP", "Dell", "Lenovo", "Asus"];

export default function DetailProduit() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState("featured");
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState(null);
  const [priceFilter, setPriceFilter] = useState(null);

  // --- Logic: Filtering & Sorting ---
  const filteredProducts = useMemo(() => {
    let result = INITIAL_PRODUCTS.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchesPrice = !priceFilter || (p.price >= priceFilter.min && p.price <= priceFilter.max);
      return matchesSearch && matchesBrand && matchesPrice;
    });

    if (sortBy === 'low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'high') result.sort((a, b) => b.price - a.price);
    
    return result;
  }, [searchQuery, selectedBrands, sortBy, priceFilter]);

  // --- Actions ---
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    showToast(`${product.brand} ajouté au panier !`);
  };

  const toggleBrand = (brand) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#0f1111]">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-bounce">
          <div className="bg-[#232f3e] text-white px-6 py-3 rounded-lg shadow-2xl flex items-center gap-3 border-b-4 border-orange-500">
            <CheckCircle2 className="text-green-400 w-5 h-5" />
            <span className="font-medium">{toast}</span>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="bg-[#232f3e] text-white sticky top-0 z-50">
        <div className="max-w-[1500px] mx-auto flex items-center p-2 gap-2 md:gap-4">
          {/* Logo */}
          <div className="flex items-center px-2 py-1 border border-transparent hover:border-white cursor-pointer transition-all rounded-sm">
            <span className="text-2xl font-bold tracking-tight">Goobol<span className="text-[#febd69]">.cd</span></span>
          </div>

          {/* Location */}
          <div className="hidden lg:flex items-center px-2 py-1 border border-transparent hover:border-white cursor-pointer rounded-sm">
            <MapPin className="w-5 h-5 mt-2" />
            <div className="ml-1">
              <p className="text-[12px] text-gray-300 leading-none">Livrer à</p>
              <p className="text-[14px] font-bold leading-tight">Goma, RDC</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-grow flex h-10 rounded-md overflow-hidden focus-within:ring-[3px] focus-within:ring-[#f3a847]">
            <select 
              className="bg-gray-100 text-gray-700 text-[12px] px-3 border-r outline-none cursor-pointer hover:bg-gray-200"
              onChange={(e) => e.target.value === 'all' ? setSelectedBrands([]) : setSelectedBrands([e.target.value])}
            >
              <option value="all">Toutes</option>
              {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <input 
              type="text" 
              placeholder="Rechercher sur Goobol.cd"
              className="flex-grow px-3 text-black outline-none text-[15px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 transition-colors flex items-center justify-center">
              <Search className="w-6 h-6 text-[#232f3e]" strokeWidth={2.5} />
            </button>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-1 md:gap-4 px-2">
            <div className="hidden md:block px-2 py-1 border border-transparent hover:border-white cursor-pointer rounded-sm">
              <p className="text-[12px] leading-none text-gray-300">Bonjour, Identifiez-vous</p>
              <p className="text-[14px] font-bold leading-tight flex items-center">Compte <ChevronDown className="w-3 h-3 ml-1" /></p>
            </div>
            
            {/* Cart */}
            <div className="relative flex items-end px-2 py-1 border border-transparent hover:border-white cursor-pointer rounded-sm group">
              <div className="relative">
                <span className="absolute -top-1 left-4 bg-[#f3a847] text-[#232f3e] font-bold rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center text-[12px]">
                  {cart.length}
                </span>
                <ShoppingCart className="w-8 h-8" />
              </div>
              <span className="font-bold text-[14px] ml-1 mt-auto hidden sm:inline">Panier</span>
            </div>
          </div>
        </div>

        {/* Sub-Nav */}
        <div className="bg-[#37475a] flex items-center p-2 px-4 gap-4 text-[14px] overflow-x-auto whitespace-nowrap scrollbar-hide">
          <button className="flex items-center font-bold hover:outline outline-1 outline-white p-1 rounded-sm">
            <Menu className="w-5 h-5 mr-1" /> Toutes
          </button>
          {["Ventes Flash", "Meilleures Ventes", "Service Client", "Livraison Express Goma", "Laptops", "Informatique"].map(item => (
            <span key={item} className="hover:outline outline-1 outline-white p-1 cursor-pointer rounded-sm">
              {item}
            </span>
          ))}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="flex max-w-[1500px] mx-auto min-h-screen">
        
        {/* SIDEBAR */}
        <aside className="hidden md:block w-64 p-4 shrink-0 border-r border-gray-200">
          <div className="mb-6">
            <h3 className="font-bold text-[14px] mb-2">Livraison Goobol.cd</h3>
            <label className="flex items-center gap-2 text-[14px] cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded" defaultChecked />
              <span><span className="text-blue-600 font-bold italic">Express</span> Goma</span>
            </label>
          </div>

          <div className="border-b pb-4 mb-4">
            <h3 className="font-bold text-[14px] mb-2">Marque</h3>
            <div className="space-y-1">
              {BRANDS.map(brand => (
                <label key={brand} className="flex items-center gap-2 text-[14px] cursor-pointer hover:text-orange-600">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                  />
                  {brand}
                </label>
              ))}
            </div>
          </div>

          <div className="border-b pb-4 mb-4">
            <h3 className="font-bold text-[14px] mb-2">Avis clients</h3>
            {[4, 3, 2, 1].map(stars => (
              <div key={stars} className="flex items-center gap-1 text-[14px] cursor-pointer hover:text-orange-600 group mb-1">
                <div className="flex text-[#ffa41c]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < stars ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <span className="text-gray-700 group-hover:text-orange-600">& plus</span>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-bold text-[14px] mb-2">Prix</h3>
            <ul className="text-[14px] space-y-1 text-gray-800">
              <li 
                className={`cursor-pointer hover:text-orange-600 ${priceFilter?.max === 500000 ? 'font-bold text-orange-600' : ''}`}
                onClick={() => setPriceFilter({min: 0, max: 500000})}
              >Moins de 500.000 FC</li>
              <li 
                className={`cursor-pointer hover:text-orange-600 ${priceFilter?.min === 500000 ? 'font-bold text-orange-600' : ''}`}
                onClick={() => setPriceFilter({min: 500000, max: 1500000})}
              >500.000 - 1.500.000 FC</li>
              <li 
                className={`cursor-pointer hover:text-orange-600 ${priceFilter?.min === 1500000 ? 'font-bold text-orange-600' : ''}`}
                onClick={() => setPriceFilter({min: 1500000, max: 10000000})}
              >Plus de 1.500.000 FC</li>
              {priceFilter && (
                <li onClick={() => setPriceFilter(null)} className="text-blue-600 cursor-pointer pt-2 text-xs flex items-center">
                   <X className="w-3 h-3 mr-1" /> Effacer le filtre prix
                </li>
              )}
            </ul>
          </div>
        </aside>

        {/* PRODUCTS LIST */}
        <main className="flex-grow p-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border shadow-sm rounded px-4 py-2 mb-6 bg-white">
            <h1 className="text-[14px]">
              {filteredProducts.length} résultats pour 
              <span className="font-bold text-orange-700 text-lg ml-1">
                "{searchQuery || 'Laptops'}"
              </span>
            </h1>
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <span className="text-[12px] text-gray-500 whitespace-nowrap">Trier par :</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-100 border border-gray-300 rounded-md py-1 px-2 text-[12px] outline-none cursor-pointer focus:ring-1 focus:ring-orange-500 shadow-inner"
              >
                <option value="featured">Mis en avant</option>
                <option value="low">Prix : Croissant</option>
                <option value="high">Prix : Décroissant</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div key={product.id} className="flex flex-col md:flex-row gap-6 border-b pb-8 group">
                  {/* Product Image */}
                  <div className="w-full md:w-64 aspect-square bg-gray-50 flex items-center justify-center rounded-lg overflow-hidden cursor-pointer relative p-4 shrink-0">
                    <img 
                      src={product.img} 
                      alt={product.title} 
                      className="max-h-full transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-grow flex flex-col justify-between py-2">
                    <div>
                      {product.choice && (
                        <div className="inline-flex items-center bg-[#232f3e] text-white px-2 py-0.5 text-[12px] font-bold rounded-sm mb-2" style={{ clipPath: 'polygon(0% 0%, 95% 0%, 100% 50%, 95% 100%, 0% 100%)' }}>
                          Goobol's <span className="text-[#febd69] ml-1">Choice</span>
                        </div>
                      )}
                      <h2 className="text-[18px] font-medium leading-tight mb-1 hover:text-[#c45500] cursor-pointer">
                        {product.title}
                      </h2>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex text-[#ffa41c]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < product.rating ? 'fill-current' : ''}`} />
                          ))}
                        </div>
                        <span className="text-blue-600 text-[14px] hover:text-[#c45500] cursor-pointer">
                          {product.reviews.toLocaleString()} avis
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-start gap-0.5 mb-2">
                        <span className="text-[13px] font-semibold mt-1">FC</span>
                        <span className="text-[28px] font-medium leading-none">
                          {product.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="text-[14px] text-gray-600 space-y-1">
                        <p>Reçu <span className="font-bold">{product.delivery}</span></p>
                        <p>Livraison GRATUITE par Goobol à <span className="underline">Goma</span></p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 mt-4">
                      <button 
                        onClick={() => addToCart(product)}
                        className="bg-[#ffd814] hover:bg-[#f7ca00] px-8 py-2 rounded-full text-[13px] font-medium border border-[#fcd200] shadow-sm active:scale-95 transition-all"
                      >
                        Ajouter au panier
                      </button>
                      <button 
                        onClick={() => showToast("Initialisation de l'achat...")}
                        className="bg-[#ffa41c] hover:bg-[#fa8900] px-8 py-2 rounded-full text-[13px] font-medium border border-[#ee9400] shadow-sm active:scale-95 transition-all"
                      >
                        Acheter maintenant
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 flex flex-col items-center">
                <div className="bg-gray-100 p-6 rounded-full mb-4">
                  <Search className="w-12 h-12 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold">Aucun résultat trouvé</h3>
                <p className="text-gray-500">Essayez de modifier vos filtres ou votre recherche.</p>
                <button 
                  onClick={() => {setSelectedBrands([]); setSearchQuery(""); setPriceFilter(null);}}
                  className="mt-4 text-blue-600 font-bold hover:underline"
                >
                  Réinitialiser tout
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* FOOTER */}
      <footer className="mt-12">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="w-full bg-[#37475a] hover:bg-[#485769] text-white py-4 text-[13px] font-bold transition-colors flex items-center justify-center gap-2"
        >
          <ArrowUp className="w-4 h-4" /> Retour en haut
        </button>
        
        <div className="bg-[#232f3e] text-white py-12 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <h4 className="font-bold text-[16px] mb-4">Pour mieux nous connaître</h4>
              <ul className="space-y-2 text-[14px] text-gray-300">
                <li className="hover:underline cursor-pointer">À propos</li>
                <li className="hover:underline cursor-pointer">Carrières</li>
                <li className="hover:underline cursor-pointer">Blog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[16px] mb-4">Gagner de l'argent</h4>
              <ul className="space-y-2 text-[14px] text-gray-300">
                <li className="hover:underline cursor-pointer">Vendre sur Goobol</li>
                <li className="hover:underline cursor-pointer">Devenir Partenaire</li>
                <li className="hover:underline cursor-pointer">Publicité</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[16px] mb-4">Moyens de paiement</h4>
              <ul className="space-y-2 text-[14px] text-gray-300">
                <li className="hover:underline cursor-pointer">M-Pesa</li>
                <li className="hover:underline cursor-pointer">Airtel Money</li>
                <li className="hover:underline cursor-pointer">Orange Money</li>
                <li className="hover:underline cursor-pointer">Cartes Bancaires</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[16px] mb-4">Besoin d'aide ?</h4>
              <ul className="space-y-2 text-[14px] text-gray-300">
                <li className="hover:underline cursor-pointer">Votre compte</li>
                <li className="hover:underline cursor-pointer">Vos commandes</li>
                <li className="hover:underline cursor-pointer">Tarifs de livraison</li>
                <li className="hover:underline cursor-pointer">Aide & Contact</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-700 text-center text-[12px] text-gray-400">
            <p className="flex justify-center items-center gap-4 mb-4">
              <span className="font-bold text-white">Goobol.cd</span>
              <span className="hover:underline cursor-pointer">Conditions générales de vente</span>
              <span className="hover:underline cursor-pointer">Cookies</span>
              <span className="hover:underline cursor-pointer">Données personnelles</span>
            </p>
            <p>© 2024 - 2026 Goobol.cd, Inc. ou ses filiales - Goma, Nord-Kivu</p>
          </div>
        </div>
      </footer>
    </div>
  );
}