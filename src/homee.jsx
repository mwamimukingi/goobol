import React, { useState, useEffect, useMemo } from 'react';
import { 
  Menu, Search, ShoppingCart, MapPin, ChevronDown, User, 
  X, Star, ArrowLeft, Globe, ChevronRight, ChevronLeft, Trash2, CheckCircle
} from 'lucide-react';

// --- MOCK DATA ---
const categories = [
  "Arts et artisanat", "Automobile", "Bébé", 
  "Beauté", "Livres", "Mode", "Ordinateurs", 
  "Musique numérique", "Électronique", "Jeux vidéo", "Cuisine", "Bagages"
];

const mockProducts = [
  { id: 1, title: "T-shirt basique en coton pour homme coupe classique", price: 15.99, rating: 4.5, reviews: 12453, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", category: "Mode", description: "100% Coton. Lavage en machine. Coupe classique confortable." },
  { id: 2, title: "Casque Audio Sans Fil à Réduction de Bruit Active, Autonomie 30h", price: 299.00, rating: 4.8, reviews: 8432, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", category: "Électronique", description: "Réduction de bruit exceptionnelle. Qualité audio premium. Autonomie longue durée." },
  { id: 3, title: "Montre Connectée Sport Étanche avec Suivi de la Fréquence Cardiaque", price: 129.50, rating: 4.3, reviews: 3211, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", category: "Électronique", description: "Suivez vos activités, votre sommeil et votre rythme cardiaque en temps réel." },
  { id: 4, title: "Set de pinceaux de maquillage professionnels 12 pièces", price: 24.99, rating: 4.6, reviews: 563, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80", category: "Beauté", description: "Poils synthétiques doux, manches en bois de qualité." },
  { id: 5, title: "Sac à dos de voyage vintage en toile imperméable", price: 45.00, rating: 4.4, reviews: 1890, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", category: "Bagages", description: "Grande capacité, idéal pour les voyages, l'école ou le travail." },
  { id: 6, title: "Console de Jeu Nouvelle Génération 1To SSD", price: 499.99, rating: 4.9, reviews: 25400, image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&q=80", category: "Jeux vidéo", description: "Graphismes ultra HD, temps de chargement ultra rapides." },
  { id: 7, title: "Chaussures de course légères et respirantes pour hommes", price: 79.99, rating: 4.2, reviews: 432, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", category: "Mode", description: "Semelle amortissante, parfait pour le running et le fitness." },
  { id: 8, title: "Ensemble de Casseroles Antiadhésives en Aluminium, 5 Pièces", price: 110.00, rating: 4.7, reviews: 675, image: "https://images.unsplash.com/photo-1584990347449-a6abddde9e36?w=500&q=80", category: "Cuisine", description: "Revêtement antiadhésif durable, compatible tous feux dont induction." },
  { id: 9, title: "Livre d'Architecture Moderne - Édition Illustrée", price: 35.50, rating: 4.8, reviews: 120, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80", category: "Livres", description: "Un voyage à travers les plus belles réalisations architecturales du 21e siècle." },
  { id: 10, title: "Lunettes de soleil polarisées avec protection UV400", price: 22.00, rating: 4.1, reviews: 89, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80", category: "Mode", description: "Design classique, verres polarisés pour réduire l'éblouissement." }
];

const heroImages = [
  "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2000&auto=format&fit=crop", // Shopping bags
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop", // Retro tech
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"  // Store interior
];

// --- REUSABLE COMPONENTS ---

const StarRating = ({ rating, reviews }) => {
  return (
    <div className="flex items-center space-x-1 mt-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            size={16} 
            className={`${star <= Math.round(rating) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'} `}
          />
        ))}
      </div>
      <span className="text-[#007185] text-sm hover:text-[#c45500] hover:underline cursor-pointer">
        {reviews.toLocaleString()}
      </span>
    </div>
  );
};

export default function homee() {
  // Global State
  const [currentView, setCurrentView] = useState('home'); // 'home', 'product', 'search', 'cart', 'login'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  
  // UI State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('FR');
  const [heroIndex, setHeroIndex] = useState(0);

  // Cart & User State
  const [cartItems, setCartItems] = useState([]);
  const [isAddedToCart, setIsAddedToCart] = useState(false); // Success feedback

  // --- LOGIC ---

  const cartTotalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartTotalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  // Hero Carousel Auto-play
  useEffect(() => {
    let interval;
    if (currentView === 'home') {
      interval = setInterval(() => {
        setHeroIndex((prev) => (prev + 1) % heroImages.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [currentView]);

  const prevSlide = () => setHeroIndex((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  const nextSlide = () => setHeroIndex((prev) => (prev + 1) % heroImages.length);

  // Search & Filter
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '' || selectedCategory !== 'Toutes') {
      setCurrentView('search');
    } else {
      setCurrentView('home');
    }
  };

  const handleCategoryNav = (cat) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    setCurrentView('search');
    setIsSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const filteredProducts = useMemo(() => {
    return mockProducts.filter(p => {
      const matchQuery = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory === 'Toutes' || p.category === selectedCategory;
      return matchQuery && matchCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Navigation
  const navigateTo = (view, product = null) => {
    setCurrentView(view);
    setSelectedProduct(product);
    setIsAddedToCart(false);
    window.scrollTo(0, 0);
  };

  // Cart Actions
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if(existing) {
        return prev.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item);
      }
      return [...prev, {...product, qty: 1}];
    });
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 3000);
  };

  const updateCartQty = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(prev => prev.map(item => item.id === id ? {...item, qty: newQty} : item));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // --- VIEWS ---

  const renderLogin = () => (
    <div className="bg-white min-h-screen flex flex-col items-center py-8 px-4">
      <div className="mb-6 cursor-pointer" onClick={() => navigateTo('home')}>
        <span className="text-3xl font-bold tracking-tighter flex items-baseline text-black">
          Goobol<span className="text-[#ff9900] -ml-1 text-4xl leading-none">.com</span>
        </span>
      </div>
      
      <div className="border border-gray-300 rounded-lg p-6 w-full max-w-[350px] bg-white shadow-sm">
        <h1 className="text-2xl font-normal mb-4 text-black">S'identifier</h1>
        
        <div className="mb-4">
          <label className="block text-sm font-bold mb-1 text-black">Adresse e-mail ou numéro de téléphone portable</label>
          <input type="text" className="w-full border border-gray-400 rounded px-3 py-2 outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_2px_rgba(228,121,17,0.5)] text-black bg-white" />
        </div>
        
        <button 
          onClick={() => navigateTo('home')}
          className="w-full bg-[#f0c14b] hover:bg-[#f4d078] border border-[#a88734] border-t-[#c89411] border-b-[#846a29] text-black py-1.5 rounded shadow-sm text-sm"
        >
          Continuer
        </button>

        <p className="text-xs mt-4 leading-relaxed text-black">
          En continuant, vous acceptez les <a href="#" className="text-[#0066c0] hover:underline hover:text-[#c45500]">Conditions d'utilisation</a> et la <a href="#" className="text-[#0066c0] hover:underline hover:text-[#c45500]">Déclaration de confidentialité</a> de Goobol.com
        </p>

        <div className="mt-6 flex items-center mb-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-xs text-gray-500 bg-white">Nouveau sur Goobol ?</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <button onClick={() => navigateTo('login_registre.jsx')} className="w-full bg-[#e7e9ec] hover:bg-[#d9dce1] border border-gray-400 text-black py-1.5 rounded shadow-sm text-sm">
          Créer votre compte Goobol
        </button>

        <div className="mt-4 flex items-center mb-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-xs text-gray-500 bg-white">Ou</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <button 
          onClick={() => navigateTo('home')}
          className="w-full bg-white hover:bg-gray-50 border border-gray-400 text-black py-2 rounded shadow-sm text-sm flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuer avec Google
        </button>
      </div>

      {/* Login Footer */}
      <div className="mt-8 pt-6 border-t border-gray-200 w-full flex flex-col items-center">
         <div className="flex gap-6 text-xs text-[#0066c0] mb-2">
           <a href="#" className="hover:underline hover:text-[#c45500]">Conditions d'utilisation</a>
           <a href="#" className="hover:underline hover:text-[#c45500]">Déclaration de confidentialité</a>
           <a href="#" className="hover:underline hover:text-[#c45500]">Aide</a>
         </div>
         <p className="text-xs text-gray-600">© 1996-2026, Goobol.com, Inc. ou ses filiales</p>
      </div>
    </div>
  );

  const renderCart = () => (
    <div className="bg-[#eaeded] min-h-screen p-4 md:p-8">
      <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row gap-6">
        
        {/* Cart Items List */}
        <div className="flex-grow bg-white p-6 shadow-sm flex flex-col">
          <h1 className="text-3xl font-medium text-black mb-2">Votre panier</h1>
          <p className="text-sm text-[#007185] hover:underline cursor-pointer mb-4 text-right">Désélectionner tous les articles</p>
          <div className="border-b border-gray-300 mb-4"></div>

          {cartItems.length === 0 ? (
            <div className="py-10 text-center">
              <h2 className="text-2xl font-bold mb-4 text-black">Votre panier Goobol est vide.</h2>
              <button 
                onClick={() => navigateTo('home')}
                className="text-[#007185] hover:underline hover:text-[#c45500]"
              >
                Continuer vos achats
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex flex-col sm:flex-row gap-4 border-b border-gray-200 pb-6">
                  <div className="w-full sm:w-40 flex-shrink-0 cursor-pointer" onClick={() => navigateTo('product', item)}>
                    <img src={item.image} alt={item.title} className="w-full h-40 object-contain mix-blend-multiply" />
                  </div>
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-medium text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer line-clamp-2" onClick={() => navigateTo('product', item)}>
                        {item.title}
                      </h3>
                      <span className="text-xl font-bold ml-4 text-black">${item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-green-700 mt-1">En stock</p>
                    <p className="text-xs text-gray-500 mt-1">Éligible à la livraison GRATUITE</p>
                    <p className="text-xs mt-1 text-black"><span className="font-bold">Style:</span> Standard</p>
                    
                    <div className="flex items-center gap-4 mt-auto pt-4">
                      <div className="flex items-center border border-gray-300 rounded shadow-sm bg-[#f0f2f2]">
                        <button className="px-3 py-1 hover:bg-gray-200 text-black font-bold" onClick={() => updateCartQty(item.id, item.qty - 1)}>-</button>
                        <span className="px-4 py-1 bg-white border-x border-gray-300 text-black">{item.qty}</span>
                        <button className="px-3 py-1 hover:bg-gray-200 text-black font-bold" onClick={() => updateCartQty(item.id, item.qty + 1)}>+</button>
                      </div>
                      <div className="border-l border-gray-300 h-5"></div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm text-[#007185] hover:underline flex items-center gap-1"
                      >
                        <Trash2 size={14} /> Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="text-right text-lg mt-2 text-black">
                Sous-total ({cartTotalItems} articles): <span className="font-bold">${cartTotalPrice.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Checkout Box */}
        {cartItems.length > 0 && (
          <div className="w-full lg:w-[300px] flex-shrink-0">
            <div className="bg-white p-5 shadow-sm mb-4">
              <div className="flex gap-2 items-start mb-4 text-sm text-green-700">
                <CheckCircle size={20} className="flex-shrink-0" />
                <span>Votre commande est éligible à la livraison standard GRATUITE.</span>
              </div>
              <h2 className="text-lg text-black mb-4">
                Sous-total ({cartTotalItems} articles): <span className="font-bold">${cartTotalPrice.toFixed(2)}</span>
              </h2>
              <button 
                onClick={() => navigateTo('login')}
                className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black py-2 rounded-lg font-medium shadow-sm"
              >
                Passer la commande
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#e3e6e6] font-sans flex flex-col text-black">
      
      {/* Hide Header/Footer if Login View */}
      {currentView !== 'login' && (
        <>
          {/* HEADER TOP ROW */}
          <header className="bg-[#131921] text-white flex flex-col lg:flex-row items-center p-2 gap-2 sticky top-0 z-40">
            
            {/* Logo & Mobile Menu */}
            <div className="flex items-center w-full lg:w-auto justify-between lg:mr-2">
              <div className="flex items-center">
                <button 
                  className="p-2 hover:border-white border border-transparent rounded cursor-pointer lg:hidden"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <Menu size={24} />
                </button>
                <div 
                  className="flex items-center hover:border-white border border-transparent p-1 rounded cursor-pointer lg:ml-1"
                  onClick={() => navigateTo('home')}
                >
                  <span className="text-2xl font-bold tracking-tighter mt-1 flex items-baseline">
                    goobol
                    <span className="text-[#ff9900] -ml-1 text-3xl leading-none">.</span>
                  </span>
                </div>
              </div>
              
              {/* Mobile Right Icons */}
              <div className="flex lg:hidden items-center gap-2">
                 <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight" onClick={() => navigateTo('login')}>
                  <span className="text-sm font-bold">Se connecter <ChevronRight size={14} className="inline" /></span>
                </div>
                <div className="flex items-center p-2 relative cursor-pointer" onClick={() => navigateTo('cart')}>
                  <ShoppingCart size={24} />
                  <span className="absolute top-0 right-0 bg-[#f08804] text-[#131921] font-bold rounded-full h-5 w-5 flex items-center justify-center text-xs">
                    {cartTotalItems}
                  </span>
                </div>
              </div>
            </div>

            {/* Location (Desktop) */}
            <div 
              className="hidden lg:flex flex-col hover:border-white border border-transparent p-1 px-2 rounded cursor-pointer min-w-max"
              onClick={() => setIsLocationModalOpen(true)}
            >
              <span className="text-gray-300 text-[11px] ml-4 leading-none">Livrer à</span>
              <div className="flex items-center font-bold text-sm leading-tight">
                <MapPin size={16} className="mr-1" />
                Congo, la Répub...
              </div>
            </div>

            {/* Search Bar - Takes full remaining width */}
            <form onSubmit={handleSearchSubmit} className="flex-1 flex w-full lg:w-auto mt-2 lg:mt-0 rounded-md overflow-hidden h-10 border-2 border-transparent focus-within:border-[#f08804] bg-white">
              <select 
                className="bg-gray-100 text-black text-xs px-2 border-r border-gray-300 outline-none hidden md:block cursor-pointer hover:bg-gray-200 w-auto max-w-[150px]"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="Toutes">Toutes</option>
                {categories.map((c, i) => <option key={i} value={c}>{c}</option>)}
              </select>
              <input 
                type="text" 
                placeholder="Rechercher sur Goobol"
                className="flex-1 px-3 text-black outline-none w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="bg-[#febd69] hover:bg-[#f3a847] px-4 flex items-center justify-center text-black cursor-pointer transition-colors">
                <Search size={20} />
              </button>
            </form>

            {/* Desktop Right Side Nav */}
            <div className="hidden lg:flex items-center gap-1 text-sm ml-2">
              
              {/* Language Picker */}
              <div 
                className="relative flex items-center font-bold hover:border-white border border-transparent p-2 rounded cursor-pointer h-10"
                onMouseEnter={() => setIsLangMenuOpen(true)}
                onMouseLeave={() => setIsLangMenuOpen(false)}
              >
                <Globe size={16} className="mr-1 text-gray-300" />
                {currentLang} <ChevronDown size={12} className="ml-1 text-gray-400" />
                
                {/* Language Dropdown */}
                {isLangMenuOpen && (
                  <div className="absolute top-full right-0 bg-white text-black p-3 rounded shadow-xl border border-gray-200 w-48 z-50">
                     <div className="font-bold text-sm mb-2">Changer de langue</div>
                     <label className="flex items-center gap-2 cursor-pointer hover:text-[#f08804]">
                       <input type="radio" name="lang" checked={currentLang==='FR'} onChange={() => setCurrentLang('FR')} className="accent-[#e77600]"/>
                       Français - FR
                     </label>
                     <label className="flex items-center gap-2 mt-2 cursor-pointer hover:text-[#f08804]">
                       <input type="radio" name="lang" checked={currentLang==='EN'} onChange={() => setCurrentLang('EN')} className="accent-[#e77600]"/>
                       English - EN
                     </label>
                  </div>
                )}
              </div>

              {/* Account */}
              <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight h-10 justify-center" onClick={() => navigateTo('login')}>
                <span className="text-[11px] font-normal">Bonjour, connectez-vous</span>
                <span className="font-bold flex items-center text-sm">Comptes et listes <ChevronDown size={12} className="ml-1 text-gray-400" /></span>
              </div>

              {/* Orders */}
              <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight h-10 justify-center hidden xl:flex">
                <span className="text-[11px] font-normal">Retours</span>
                <span className="font-bold text-sm">& Commandes</span>
              </div>

              {/* Cart */}
              <div className="flex items-center hover:border-white border border-transparent p-2 rounded cursor-pointer font-bold relative group h-10" onClick={() => navigateTo('cart')}>
                <div className="relative flex items-center">
                   <ShoppingCart size={36} className="text-white" />
                   <span className="absolute top-[-5px] left-[15px] text-[#f08804] font-bold text-base bg-[#131921] px-1 rounded">{cartTotalItems}</span>
                </div>
                <span className="mt-4 hidden md:block text-sm">Panier</span>
              </div>
            </div>
          </header>

          {/* HEADER BOTTOM NAV */}
          <nav className="bg-[#232f3e] text-white text-sm flex items-center px-4 py-1 overflow-x-auto whitespace-nowrap hide-scrollbar">
            <div 
              className="flex items-center gap-1 hover:border-white border border-transparent p-1 rounded cursor-pointer font-bold mr-2"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={20} /> Toutes
            </div>
            {[
              "Ventes Flash", "Service Client", "Cartes cadeaux", 
              "Vendre", "Goobol Basics", "Cuisine et Maison", "Informatique"
            ].map((item, idx) => (
              <div key={idx} className="hover:border-white border border-transparent p-1 px-2 rounded cursor-pointer mx-1">
                {item}
              </div>
            ))}
          </nav>
        </>
      )}

      {/* MAIN CONTENT AREA - NO MAX WIDTH (w-full) */}
      <main className="flex-1 w-full mx-auto relative pb-10">
        
        {/* VIEW: LOGIN */}
        {currentView === 'login' && renderLogin()}

        {/* VIEW: CART */}
        {currentView === 'cart' && renderCart()}

        {/* VIEW: SEARCH RESULTS */}
        {currentView === 'search' && (
          <div className="p-4 bg-white min-h-screen">
            <div className="border-b border-gray-200 pb-2 mb-4 flex justify-between items-center">
              <p className="text-sm text-gray-600 font-medium">
                1-{filteredProducts.length} résultats pour {selectedCategory !== 'Toutes' ? <span className="font-bold text-black">{selectedCategory}</span> : "Toutes catégories"}
                {searchQuery && <span> et <span className="text-[#c45500] font-bold">"{searchQuery}"</span></span>}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <div key={product.id} className="border border-gray-200 p-4 rounded hover:shadow-lg transition-shadow bg-white flex flex-col group cursor-pointer" onClick={() => navigateTo('product', product)}>
                    <div className="h-56 w-full mb-4 overflow-hidden flex items-center justify-center bg-gray-50 relative">
                      <img src={product.image} alt={product.title} className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
                    </div>
                    <h2 className="text-base font-medium line-clamp-2 text-gray-900 group-hover:text-[#c45500]">{product.title}</h2>
                    <StarRating rating={product.rating} reviews={product.reviews} />
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-xs align-top">$</span>
                      <span className="text-3xl font-semibold text-black">{Math.floor(product.price)}</span>
                      <span className="text-xs align-top">{(product.price % 1).toFixed(2).substring(2)}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Livraison GRATUITE pour les premières commandes</p>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
                  <Search size={48} className="text-gray-300 mb-4" />
                  <h3 className="text-xl font-bold text-black mb-2">Aucun résultat trouvé.</h3>
                  <p className="text-gray-500">Essayez de vérifier l'orthographe ou d'élargir votre recherche.</p>
                  <button onClick={() => {setSearchQuery(''); setSelectedCategory('Toutes');}} className="mt-4 text-[#007185] hover:underline">Effacer les filtres</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW: PRODUCT DETAILS */}
        {currentView === 'product' && selectedProduct && (
          <div className="bg-white p-4 md:p-8 min-h-screen border-t border-gray-200">
            {isAddedToCart && (
              <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 flex items-center font-bold">
                <CheckCircle className="mr-2" /> Ajouté au panier !
              </div>
            )}
            
            <button onClick={() => setCurrentView('search')} className="mb-4 text-sm text-[#007185] hover:text-[#c45500] flex items-center group">
              <ArrowLeft size={16} className="mr-1 group-hover:-translate-x-1 transition-transform" /> Retour aux résultats
            </button>

            <div className="flex flex-col lg:flex-row gap-10">
              {/* Product Image */}
              <div className="w-full lg:w-[40%] flex justify-center sticky top-24 h-max">
                <img src={selectedProduct.image} alt={selectedProduct.title} className="max-h-[600px] object-contain cursor-zoom-in" />
              </div>
              
              {/* Product Info */}
              <div className="w-full lg:w-[40%]">
                <div className="text-sm text-[#007185] hover:text-[#c45500] hover:underline cursor-pointer mb-1">
                  Visiter la boutique {selectedProduct.category}
                </div>
                <h1 className="text-2xl md:text-3xl font-medium leading-tight text-black mb-2">{selectedProduct.title}</h1>
                <div className="border-b pb-3 mb-3 border-gray-200">
                  <StarRating rating={selectedProduct.rating} reviews={selectedProduct.reviews} />
                </div>
                
                <div className="mb-4 flex flex-col">
                  <div className="flex items-center gap-3">
                     <span className="text-red-600 text-2xl font-light">-15%</span>
                     <span className="text-3xl font-medium text-black flex items-start">
                        <span className="text-sm mt-1">$</span>{selectedProduct.price}
                     </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Prix de liste: <span className="line-through">${(selectedProduct.price * 1.15).toFixed(2)}</span></p>
                  <p className="text-sm text-gray-500">Les prix incluent la TVA.</p>
                </div>
                
                <div className="mb-6 space-y-2 text-sm text-black">
                  <p><span className="font-bold w-24 inline-block">Marque</span> Générique</p>
                  <p><span className="font-bold w-24 inline-block">Couleur</span> Noir / Standard</p>
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-3">
                  <h3 className="font-bold text-base text-black">À propos de cet article</h3>
                  <ul className="list-disc pl-5 text-sm space-y-2 text-black">
                    <li>{selectedProduct.description}</li>
                    <li>Design de haute qualité pour une durabilité maximale.</li>
                    <li>Parfait pour une utilisation quotidienne ou professionnelle.</li>
                    <li>Léger, ergonomique et facile à transporter.</li>
                  </ul>
                </div>
              </div>

              {/* Add to Cart Box (Right side on Desktop) */}
              <div className="w-full lg:w-[20%]">
                <div className="border border-gray-300 rounded-lg p-4 shadow-sm bg-white sticky top-24">
                  <p className="text-2xl font-medium text-black flex items-start mb-2">
                    <span className="text-sm mt-1">$</span>{selectedProduct.price}
                  </p>
                  <p className="text-sm mb-4"><span className="text-green-700 font-bold">En Stock.</span></p>
                  
                  <div className="mb-4">
                    <label className="text-sm font-bold text-black mr-2">Qté:</label>
                    <select className="border border-gray-300 rounded p-1 shadow-sm bg-[#f0f2f2] text-black w-20 cursor-pointer">
                      {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>

                  <button 
                    onClick={() => addToCart(selectedProduct)}
                    className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black py-2 rounded-full shadow-sm mb-3 font-medium transition-colors"
                  >
                    Ajouter au panier
                  </button>
                  <button 
                     onClick={() => navigateTo('login')}
                     className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-black py-2 rounded-full shadow-sm font-medium transition-colors"
                  >
                    Acheter cet article
                  </button>
                  <div className="mt-4 text-xs text-[#007185] hover:text-[#c45500] cursor-pointer flex items-center justify-center gap-1">
                     Transactions sécurisées
                  </div>

                  <div className="mt-4 text-xs space-y-2 text-gray-500">
                    <div className="flex justify-between"><span className="text-black">Expédié par</span> <span>Goobol</span></div>
                    <div className="flex justify-between"><span className="text-black">Vendu par</span> <span>Boutique Officielle</span></div>
                    <div className="flex justify-between"><span className="text-black">Retours</span> <span className="text-[#007185]">Délai de 30 jours</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: HOME PAGE */}
        {currentView === 'home' && (
          <div className="w-full bg-[#e3e6e6]">
            
            {/* Functional Hero Carousel */}
            <div className="relative w-full h-[250px] sm:h-[400px] md:h-[600px] overflow-hidden bg-gray-900 group">
                
                {/* Images */}
                {heroImages.map((src, index) => (
                  <img 
                    key={index}
                    src={src} 
                    alt={`Hero ${index}`} 
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === heroIndex ? 'opacity-100' : 'opacity-0'}`} 
                  />
                ))}

                {/* Left/Right Buttons */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-2 md:left-6 top-1/3 z-20 bg-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity p-2 focus:outline-none"
                >
                  <ChevronLeft size={60} className="filter drop-shadow-lg stroke-[1.5]" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-2 md:right-6 top-1/3 z-20 bg-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity p-2 focus:outline-none"
                >
                  <ChevronRight size={60} className="filter drop-shadow-lg stroke-[1.5]" />
                </button>

                {/* Gradient to blend with background below */}
                <div className="absolute bottom-0 w-full h-32 md:h-72 bg-gradient-to-t from-[#e3e6e6] to-transparent z-10 pointer-events-none"></div>
            </div>

            {/* Grid Cards (Overlapping Hero) */}
            <div className="relative z-20 -mt-20 md:-mt-80 px-4 md:px-8 max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              
              {/* Card 1 */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm z-20 h-[420px]">
                <h2 className="text-xl font-bold mb-3 text-black">Tendances Mode & Vêtements</h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-4 flex-grow">
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Mode')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=200" alt="Jeans" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Jeans</p>
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Mode')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=200" alt="Hauts" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Hauts</p>
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Mode')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200" alt="Robes" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Robes</p>
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Mode')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200" alt="Chaussures" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Chaussures</p>
                  </div>
                </div>
                <button onClick={() => handleCategoryNav('Mode')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] text-left">Voir toutes les offres</button>
              </div>

              {/* Card 2: Cuisine */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm z-20 h-[420px]">
                <h2 className="text-xl font-bold mb-3 text-black line-clamp-2">Nouveautés Maison et Cuisine</h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-4 flex-grow">
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Cuisine')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                       <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=200" alt="Cuisine" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Cuisine</p>
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Cuisine')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=200" alt="Outils" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Habitat</p>
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Cuisine')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=200" alt="Décor" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Décor</p>
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Cuisine')}>
                    <div className="bg-gray-50 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                      <img src="https://images.unsplash.com/photo-1522771731535-6eaa83cb356f?w=200" alt="Linge" className="object-contain w-full h-full mix-blend-multiply" />
                    </div>
                    <p className="text-[11px] text-black">Linge</p>
                  </div>
                </div>
                <button onClick={() => handleCategoryNav('Cuisine')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] text-left">Découvrez les dernières nouveautés</button>
              </div>

              {/* Card 3: Électronique */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm z-20 h-[420px] cursor-pointer group" onClick={() => handleCategoryNav('Électronique')}>
                <h2 className="text-xl font-bold mb-3 text-black">Tout pour la high-tech</h2>
                <div className="flex-grow mb-4 flex items-center justify-center">
                    <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500" alt="Tech" className="object-cover w-full h-full max-h-64" />
                </div>
                <button className="text-[#007185] text-sm group-hover:underline group-hover:text-[#c45500] text-left">Découvrir l'électronique</button>
              </div>

              {/* Card 4: Sign In Prompt */}
              <div className="bg-white p-5 flex flex-col shadow-sm z-20 h-[420px]">
                <h2 className="text-xl font-bold mb-4 text-black">Connectez-vous pour une meilleure expérience</h2>
                <button 
                  onClick={() => navigateTo('login')}
                  className="w-full bg-[#ffd814] hover:bg-[#f7ca00] py-2 rounded-full text-black font-medium shadow-sm border border-[#fcd200]"
                >
                  Se connecter en toute sécurité
                </button>
                <div className="mt-auto hidden lg:block">
                   <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400" alt="Promo" className="w-full h-48 object-cover mt-4" />
                </div>
              </div>

            </div>

            {/* Row 2 of Cards */}
            <div className="px-4 md:px-8 max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
              
              {/* Jouets */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm h-[420px]">
                <h2 className="text-xl font-bold mb-3 text-black">Des jouets pour tous</h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-4 flex-grow">
                  <div className="cursor-pointer group flex flex-col h-full bg-[#6dd5ed]/20 p-2 relative overflow-hidden" onClick={() => handleCategoryNav('Arts et artisanat')}>
                    <span className="absolute bottom-1 left-0 w-full text-center text-xs font-bold bg-white/80 z-10 py-0.5 text-black">Véhicules</span>
                    <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200" alt="Toys" className="object-contain w-full h-full mix-blend-multiply group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full bg-[#a8ff78]/30 p-2 relative overflow-hidden" onClick={() => handleCategoryNav('Arts et artisanat')}>
                    <span className="absolute bottom-1 left-0 w-full text-center text-xs font-bold bg-white/80 z-10 py-0.5 text-black">Construction</span>
                    <img src="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=200" alt="Toys" className="object-contain w-full h-full mix-blend-multiply group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full bg-[#ff9a9e]/30 p-2 relative overflow-hidden" onClick={() => handleCategoryNav('Bébé')}>
                    <span className="absolute bottom-1 left-0 w-full text-center text-xs font-bold bg-white/80 z-10 py-0.5 text-black">Poupées</span>
                    <img src="https://images.unsplash.com/photo-1558066191-d3a95ab47b85?w=200" alt="Toys" className="object-contain w-full h-full mix-blend-multiply group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="cursor-pointer group flex flex-col h-full bg-[#fecfef]/50 p-2 relative overflow-hidden" onClick={() => handleCategoryNav('Bébé')}>
                    <span className="absolute bottom-1 left-0 w-full text-center text-xs font-bold bg-white/80 z-10 py-0.5 text-black">Plein air</span>
                    <img src="https://images.unsplash.com/photo-1534346917631-0d297a7e800c?w=200" alt="Toys" className="object-contain w-full h-full mix-blend-multiply group-hover:scale-110 transition-transform" />
                  </div>
                </div>
                <button onClick={() => handleCategoryNav('Bébé')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] text-left">Voir tout</button>
              </div>

              {/* Forme */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm h-[420px]">
                <h2 className="text-xl font-bold mb-3 text-black">Remise en forme</h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-4 flex-grow">
                   {[{n: "Vêtements", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200", c: "Mode"}, 
                     {n: "Montres", img: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?w=200", c: "Électronique"}, 
                     {n: "Équipement", img: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=200", c: "Mode"}, 
                     {n: "Accessoires", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200", c: "Mode"}].map((item, idx) => (
                    <div key={idx} className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav(item.c)}>
                      <div className="bg-[#f0f2f2] flex-grow aspect-square flex items-center justify-center p-2 mb-1 relative">
                         <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#ffd814] to-transparent opacity-10 pointer-events-none"></div>
                         <img src={item.img} alt={item.n} className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform relative z-10" />
                      </div>
                      <p className="text-[11px] text-black">{item.n}</p>
                    </div>
                   ))}
                </div>
                <button onClick={() => handleCategoryNav('Mode')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] text-left">Découvrez-en plus</button>
              </div>
              
              {/* Voyage */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm h-[420px]">
                <h2 className="text-xl font-bold mb-3 text-black line-clamp-2">Indispensables de voyage</h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-4 flex-grow">
                   {[{n: "Sacs à dos", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200"}, 
                     {n: "Valises", img: "https://images.unsplash.com/photo-1565026057447-bc90a3dce187?w=200"}, 
                     {n: "Trousses", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=200"}, 
                     {n: "Sacs à main", img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=200"}].map((item, idx) => (
                    <div key={idx} className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Bagages')}>
                      <div className="bg-[#d5e1df]/30 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                         <img src={item.img} alt={item.n} className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="text-[11px] text-black">{item.n}</p>
                    </div>
                   ))}
                </div>
                <button onClick={() => handleCategoryNav('Bagages')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] text-left">Explorez les bagages</button>
              </div>

              {/* Beauté */}
              <div className="bg-white p-5 flex flex-col justify-between shadow-sm h-[420px]">
                <h2 className="text-xl font-bold mb-3 text-black line-clamp-2">Améliorez votre routine beauté</h2>
                <div className="grid grid-cols-2 gap-x-3 gap-y-4 mb-4 flex-grow">
                   {[{n: "Maquillage", img: "https://images.unsplash.com/photo-1512496015851-a1fb82bc7190?w=200"}, 
                     {n: "Pinceaux", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200"}, 
                     {n: "Éponges", img: "https://images.unsplash.com/photo-1627914436894-67d983411a01?w=200"}, 
                     {n: "Miroirs", img: "https://images.unsplash.com/photo-1620121478247-ec786f9be423?w=200"}].map((item, idx) => (
                    <div key={idx} className="cursor-pointer group flex flex-col h-full" onClick={() => handleCategoryNav('Beauté')}>
                      <div className="bg-[#ffebef]/60 flex-grow aspect-square flex items-center justify-center p-2 mb-1">
                         <img src={item.img} alt={item.n} className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform" />
                      </div>
                      <p className="text-[11px] text-black">{item.n}</p>
                    </div>
                   ))}
                </div>
                <button onClick={() => handleCategoryNav('Beauté')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] text-left">Voir la boutique beauté</button>
              </div>
            </div>

            {/* Horizontal Scroll / Carousel sections */}
            <div className="px-4 md:px-8 max-w-[1600px] mx-auto mt-8">
              <div className="bg-white p-5 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-black">Articles que vous pourriez aimer</h2>
                  <button onClick={() => setCurrentView('search')} className="text-[#007185] text-sm hover:underline hover:text-[#c45500] hidden sm:block">Explorez davantage</button>
                </div>
                
                <div className="relative flex items-center group">
                  <div className="flex gap-6 overflow-x-auto hide-scrollbar scroll-smooth py-2 px-1 pb-4">
                    {mockProducts.map((prod) => (
                      <div key={`rec-${prod.id}`} className="flex-shrink-0 cursor-pointer w-48 flex flex-col" onClick={() => navigateTo('product', prod)}>
                        <div className="h-48 w-full bg-gray-50 flex items-center justify-center p-2 mb-2">
                           <img src={prod.image} alt={prod.title} className="max-h-full max-w-full object-contain mix-blend-multiply hover:scale-105 transition-transform" />
                        </div>
                        <h3 className="text-[#007185] text-sm line-clamp-2 hover:underline hover:text-[#c45500]">{prod.title}</h3>
                        <StarRating rating={prod.rating} reviews={prod.reviews} />
                        <p className="text-[#B12704] mt-1 font-bold text-lg">${prod.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sign in Prompt Bottom */}
            <div className="bg-white mt-8 border-y border-gray-200 py-8 flex flex-col items-center justify-center">
               <p className="text-[13px] font-medium text-black mb-1">Voir les recommandations personnalisées</p>
               <button 
                onClick={() => navigateTo('login')}
                className="bg-gradient-to-b from-[#f8e3ad] to-[#eeba37] hover:from-[#f5d78e] hover:to-[#eeb933] border border-[#a88734] border-t-[#c89411] border-b-[#846a29] text-black w-full max-w-[230px] py-1.5 rounded font-bold shadow-sm"
               >
                 Se connecter
               </button>
               <p className="text-[11px] mt-1 text-black">Nouveau client ? <button onClick={() => navigateTo('login')} className="text-[#007185] hover:text-[#c45500] hover:underline">Commencez ici.</button></p>
            </div>

          </div>
        )}
      </main>

      {/* FOOTER (Hide on login page) */}
      {currentView !== 'login' && (
        <footer className="mt-auto">
          {/* Back to top */}
          <div 
            className="bg-[#37475a] hover:bg-[#485769] text-white text-center py-4 cursor-pointer text-sm font-medium transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Retour en haut de page
          </div>

          {/* Links Area */}
          <div className="bg-[#232f3e] text-white py-10 px-4 md:px-10 border-b border-gray-700">
            <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold text-base mb-3">Apprenez à nous connaître</h3>
                <ul className="space-y-2 text-sm text-[#DDD] ">
                  <li className="hover:underline cursor-pointer">Carrières</li>
                  <li className="hover:underline cursor-pointer">Blog</li>
                  <li className="hover:underline cursor-pointer">À propos  de Goobol</li>
                  <li className="hover:underline cursor-pointer">Appareil Goobol</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-base mb-3">Gagnez de l'argent avec nous</h3>
                <ul className="space-y-2 text-sm text-[#DDD]">
                  <li className="hover:underline cursor-pointer">Vendez su Goobol</li>
                  <li className="hover:underline cursor-pointer">Devenez affilié</li>
                  <li className="hover:underline cursor-pointer">Autopubliez avec nous</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-base mb-3">Moyens de paiement</h3>
                <ul className="space-y-2 text-sm text-[#DDD]">
                  <li className="hover:underline cursor-pointer">Cartes bancaires</li>
                  <li className="hover:underline cursor-pointer">Paiement en plusieurs fois</li>
                  <li className="hover:underline cursor-pointer">Chèques-cadeaux</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-base mb-3">Besoin d'aide ?</h3>
                <ul className="space-y-2 text-sm text-[#DDD]">
                  <li className="hover:underline cursor-pointer">Voir ou suivre vos commandes</li>
                  <li className="hover:underline cursor-pointer">Tarifs et options de livraison</li>
                  <li className="hover:underline cursor-pointer">Retours et remplacements</li>
                  <li className="hover:underline cursor-pointer">Service Client</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer Bottom Setup */}
          <div className="bg-[#131921] py-8 flex flex-col items-center">
            <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
              <div className="text-2xl font-bold tracking-tighter text-white flex items-baseline mr-8 cursor-pointer" onClick={() => navigateTo('home')}>
                Goobol<span className="text-[#ff9900] -ml-1 text-3xl leading-none">.</span>
              </div>
              <div className="flex gap-2 text-sm text-[#DDD]">
                <button className="border border-gray-500 rounded px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors">
                  <Globe size={16} /> {currentLang === 'FR' ? 'Français' : 'English'}
                </button>
                <button className="border border-gray-500 rounded px-3 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors font-bold">
                  $ USD
                </button>
              </div>
            </div>
            
            <div className="text-xs text-[#DDD] text-center space-x-4">
              <a href="#" className="hover:underline">Conditions générales de vente</a>
              <a href="#" className="hover:underline">Vos informations personnelles</a>
              <a href="#" className="hover:underline">Cookies</a>
            </div>
            <div className="text-xs text-[#DDD] mt-2 text-center">
              © 1996-2026, Goobol.com, Inc. ou ses filiales. Clone créé pour démonstration.
            </div>
          </div>
        </footer>
      )}

      {/* --- MODALS & SIDEBARS OVERLAYS --- */}
      
      {/* Sidebar (Menu Hamburger) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/70 transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          ></div>
          
          {/* Sidebar Content */}
          <div className="relative w-[365px] max-w-[80%] bg-white h-full shadow-2xl flex flex-col z-50 transform transition-transform animate-slideRight text-black">
            
            {/* Sidebar Header */}
            <div 
              className="bg-[#232f3e] text-white p-4 flex items-center text-xl font-bold cursor-pointer"
              onClick={() => {setIsSidebarOpen(false); navigateTo('login');}}
            >
              <User size={28} className="mr-2" />
              Bonjour, connectez-vous
            </div>
            
            {/* Sidebar Scrollable Links */}
            <div className="overflow-y-auto flex-1 text-sm">
              
              <div className="py-4 border-b border-gray-300">
                <h3 className="font-bold px-8 mb-2 text-lg">Magasiner par rayon</h3>
                <ul className="space-y-1">
                  {categories.map((item, i) => (
                    <li 
                      key={i} 
                      onClick={() => handleCategoryNav(item)}
                      className="px-8 py-3 hover:bg-gray-200 cursor-pointer flex justify-between items-center transition-colors"
                    >
                      {item} <ChevronRight size={16} className="text-gray-400" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="py-4">
                <h3 className="font-bold px-8 mb-2 text-lg">Aide et paramètres</h3>
                <ul className="space-y-1">
                  <li onClick={() => {setIsSidebarOpen(false); navigateTo('login');}} className="px-8 py-3 hover:bg-gray-200 cursor-pointer transition-colors">Votre compte</li>
                  <li className="px-8 py-3 hover:bg-gray-200 cursor-pointer transition-colors flex items-center gap-2"><Globe size={16} className="text-gray-500"/> {currentLang === 'FR' ? 'Français' : 'English'}</li>
                  <li className="px-8 py-3 hover:bg-gray-200 cursor-pointer transition-colors flex items-center gap-2">Déconnexion</li>
                </ul>
              </div>

            </div>

            {/* Close Button */}
            <button 
              className="absolute top-4 -right-12 text-white hover:text-gray-300 focus:outline-none"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X size={32} />
            </button>
          </div>
        </div>
      )}

      {/* Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setIsLocationModalOpen(false)}></div>
          <div className="bg-white rounded-lg w-full max-w-sm z-50 shadow-2xl overflow-hidden flex flex-col relative text-black">
            <div className="bg-[#f0f2f2] p-4 font-bold border-b border-gray-300 flex justify-between items-center">
              Choisissez votre adresse
            </div>
            <div className="p-4 flex flex-col space-y-4 text-sm">
              <p className="text-gray-600 text-xs">Les options et vitesses de livraison peuvent varier selon le lieu.</p>
              
              <button 
                onClick={() => {setIsLocationModalOpen(false); navigateTo('login');}}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-black w-full py-1.5 rounded shadow-sm border border-[#fcd200]"
              >
                Connectez-vous pour voir vos adresses
              </button>
              
              <div className="flex items-center text-gray-400 text-xs my-2 before:flex-1 before:border-t before:border-gray-300 before:mr-2 after:flex-1 after:border-t after:border-gray-300 after:ml-2">
                ou saisissez un code postal américain
              </div>

              <div className="flex gap-2">
                <input type="text" className="border border-gray-400 rounded flex-1 px-2 py-1 outline-none focus:border-[#e77600] focus:shadow-[0_0_3px_rgba(228,121,17,0.5)]" />
                <button className="border border-gray-400 rounded px-4 py-1 hover:bg-gray-50 shadow-sm bg-white">Appliquer</button>
              </div>

              <div className="flex items-center text-gray-400 text-xs my-2 before:flex-1 before:border-t before:border-gray-300 before:mr-2 after:flex-1 after:border-t after:border-gray-300 after:ml-2">
                ou expédier hors des États-Unis
              </div>

              <select className="border border-gray-400 rounded w-full px-2 py-2 outline-none focus:border-[#e77600] bg-[#f0f2f2] cursor-pointer shadow-sm">
                <option>Congo, The Democratic Republic of the</option>
                <option>France</option>
                <option>Canada</option>
                <option>Belgique</option>
              </select>

              <div className="flex justify-end mt-4">
                 <button 
                  className="bg-[#ffd814] hover:bg-[#f7ca00] px-4 py-1.5 rounded shadow-sm border border-[#fcd200] font-medium"
                  onClick={() => setIsLocationModalOpen(false)}
                 >
                   Fait
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Basic Global CSS via style tag for custom utilities */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes slideRight {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slideRight {
          animation: slideRight 0.3s ease-out forwards;
        }
      `}} />
    </div>
  );
}