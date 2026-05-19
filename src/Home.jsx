import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Menu, Search, ShoppingCart, MapPin, ChevronDown, User, 
  X, Star, ArrowLeft, Globe, ChevronRight, ChevronLeft, Trash2, CheckCircle,
  ArrowUp, Sparkles, ShieldCheck, HelpCircle, Phone, Info, ShoppingBag
} from 'lucide-react';

// Importation des vues séparées dans le dossier pages (Chemins d'importation certifiés et corrigés)
import Login from './pages/LoginPage.jsx';
import Cart from './pages/Cart.jsx';
import SearchResults from './pages/Search.jsx';
import ProductDetail from './pages/ProductDetail.jsx';

// --- COMPOSANTS RÉUTILISABLES ---

// 1. Système de notation par étoiles style Amazon
export const StarRating = ({ rating, reviews }) => {
  return (
    <div className="flex items-center space-x-1 mt-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            size={14} 
            className={`${star <= Math.round(rating) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'} `}
          />
        ))}
      </div>
      <span className="text-[#007185] text-xs hover:text-[#c45500] hover:underline cursor-pointer">
        {reviews ? reviews.toLocaleString() : 0}
      </span>
    </div>
  );
};

// 2. Carte de produit haut de gamme style Amazon (Mise en page demandée par l'image 3)
const ProductCard = ({ product, navigateTo, addToCart }) => {
  // Formatage du prix : Dollars en grand, centimes en haut à droite
  const priceParts = Number(product.price).toFixed(2).split('.');
  const dollars = priceParts[0];
  const cents = priceParts[1];

  return (
    <div 
      className="bg-white p-4 border border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col h-[400px] justify-between cursor-pointer relative group rounded-sm transform hover:-translate-y-1"
      onClick={() => navigateTo('product', product)}
    >
      {/* Container d'image produit */}
      <div className="flex justify-center h-40 mb-3 p-2 bg-gray-50/50 mix-blend-multiply rounded-sm overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.title} 
          className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" 
        />
      </div>
      
      {/* Contenu de la fiche produit */}
      <div className="flex-grow flex flex-col justify-between">
        <div className="space-y-1">
          <h3 className="text-xs font-semibold text-gray-900 line-clamp-2 hover:text-[#c45500] leading-snug">
            {product.title}
          </h3>
          
          <StarRating rating={product.rating} reviews={product.reviews} />
          
          {/* Formatage de prix Amazon-Style */}
          <div className="mt-1 flex items-start text-black">
            <span className="text-[10px] font-semibold mt-0.5 mr-0.5">$</span>
            <span className="text-lg font-bold leading-none">{dollars}</span>
            <span className="text-[10px] font-semibold mt-0.5 ml-0.5">{cents}</span>
          </div>

          {/* Prime Badge & Info livraison */}
          <div className="mt-1 flex items-center gap-1">
            <span className="bg-[#00a8e1] text-white text-[8px] font-black italic px-1.5 py-0.5 rounded-sm">
              ✓ prime
            </span>
            <span className="text-[10px] text-gray-600 font-semibold">Livraison GRATUITE</span>
          </div>
          <p className="text-[10px] text-gray-900 font-bold mt-0.5">
            Livraison <span className="text-emerald-700">demain</span>
          </p>
        </div>

        {/* Bouton d'ajout panier arrondi jaune */}
        <button 
          className="mt-3 w-full"
          onClick={(e) => { 
            e.stopPropagation(); 
            addToCart(product); 
          }}
        >
          <div className="w-full bg-[#ffd814] hover:bg-[#f7ca00] active:bg-[#f0b800] text-black text-xs font-semibold py-1.5 rounded-full shadow-sm border border-[#fcd200] transition-colors text-center">
            Ajouter au panier
          </div>
        </button>
      </div>
    </div>
  );
};

// 3. Bloc Publicitaire Dynamique Multi-Grilles ou Bannière Unique (Style Amazon)
const AdBlock = ({ ad, handleCategoryNav }) => {
  if (ad.type === 'quad') {
    return (
      <div className="bg-white p-5 shadow-sm border border-gray-200 flex flex-col h-[420px] z-20 relative rounded-sm hover:shadow-md transition-shadow">
        <h2 className="text-base font-bold mb-3 text-gray-900 leading-tight">{ad.title}</h2>
        <div className="grid grid-cols-2 gap-3 flex-grow">
          {ad.items.map((item, i) => (
            <div 
              key={i} 
              className="flex flex-col cursor-pointer group justify-between" 
              onClick={() => handleCategoryNav(item.category)}
            >
              <div className="h-20 bg-gray-50 flex items-center justify-center p-2 mb-1 rounded-sm overflow-hidden border border-transparent group-hover:border-gray-200 transition-all">
                <img src={item.image} alt={item.label} className="max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
              </div>
              <span className="text-[10px] text-gray-700 font-semibold group-hover:text-[#c45500] line-clamp-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <button 
          onClick={() => handleCategoryNav(ad.category)} 
          className="text-[#007185] text-xs font-semibold hover:text-[#c45500] hover:underline mt-3 text-left"
        >
          {ad.linkText}
        </button>
      </div>
    );
  }

  // Type simple (Single banner/card)
  return (
    <div 
      className="bg-white p-5 shadow-sm border border-gray-200 flex flex-col h-[420px] z-20 relative cursor-pointer justify-between rounded-sm hover:shadow-md transition-shadow" 
      onClick={() => handleCategoryNav(ad.category)}
    >
      <h2 className="text-base font-bold mb-3 text-gray-900 leading-tight">{ad.title}</h2>
      <div className="flex-grow flex items-center justify-center overflow-hidden mb-3 bg-gray-50 rounded-sm p-4 border border-transparent hover:border-gray-200 transition-all">
        <img src={ad.image} alt={ad.title} className="object-contain w-full h-full mix-blend-multiply hover:scale-102 transition-transform duration-550" />
      </div>
      <button className="text-[#007185] text-xs font-semibold hover:text-[#c45500] hover:underline text-left">
        {ad.linkText}
      </button>
    </div>
  );
};

export default function Home() {
  // --- ÉTAT GLOBAL DE NAVIGATION ---
  const [currentView, setCurrentView] = useState('home'); 
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const navigate = useNavigate();


  const navItems = [
  { name: "Ventes Flash", path: "/" },
  { name: "Service Client", path: "/services" },
  { name: "Cartes cadeaux", path: "/services" },
  { name: "Vendre", path: "/dashboard" }
];
  // --- ÉTATS DES DONNÉES DYNAMIQUES VIA API ---
  const [categoriesMenu, setCategoriesMenu] = useState([]); // Menu accordéon
  const [products, setProducts] = useState([]);
  const [heroImages, setHeroImages] = useState([]);
  const [adsDebut, setAdsDebut] = useState([]);
  const [adsMilieu, setAdsMilieu] = useState([]);
  const [adsFin, setAdsFin] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- ÉTATS DE L'INTERFACE UTILISATEUR (UI) ---
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null); // Accordéon
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('FR');
  const [heroIndex, setHeroIndex] = useState(0);

  // --- ÉTATS DU PANIER ---
  const [cartItems, setCartItems] = useState([]);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  // --- RÉFÉRENCES POUR LES DÉFILEMENTS HORIZONTAUX ---
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  // --- POINT D'ACCÈS API UNIQUE ---
  const API_URL = 'http://mwami-mukingi-info-web-site.kesug.com/api_gloobol/home_api.php';

  // --- RÉCUPÉRATION DES DONNÉES DEPUIS L'API LOCAL ---
  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        // A. Récupération du menu dynamique avec sous-menus
        const resMenu = await fetch(`${API_URL}?action=get_categories_menu`);
        const dataMenu = await resMenu.json();
        if (dataMenu.success) setCategoriesMenu(dataMenu.menu);

        // B. Récupération du catalogue produits complet
        const resProds = await fetch(`${API_URL}?action=get_all_products`);
        const dataProds = await resProds.json();
        if (dataProds.success) {
          const mapped = dataProds.products.map(p => ({
            id: p.id, 
            title: p.nom || p.title, 
            price: parseFloat(p.prix || p.price),
            rating: parseFloat(p.rating || 4.5), 
            reviews: parseInt(p.reviews || 120),
            image: p.image_url || p.image, 
            category: p.categorie || p.category, 
            description: p.description || ""
          }));
          setProducts(mapped);
        }

        // C. Récupération du carrousel principal
        const resHero = await fetch(`${API_URL}?action=get_hero_images`);
        const dataHero = await resHero.json();
        if (dataHero.success) setHeroImages(dataHero.hero_images.map(img => img.image_url));

        // D. Récupération des bannières publicitaires triées
        const resAds = await fetch(`${API_URL}?action=get_ad_cards`);
        const dataAds = await resAds.json();
        
        // Correction : Si l'API renvoie un succès mais des tableaux de pubs vides, on force le chargement du Fallback
        if (dataAds.success && (dataAds.debut?.length > 0 || dataAds.milieu?.length > 0 || dataAds.fin?.length > 0)) {
          setAdsDebut(dataAds.debut || []);
          setAdsMilieu(dataAds.milieu || []);
          setAdsFin(dataAds.fin || []);
        } else {
          loadFallbackAds();
        }
      } catch (err) {
        console.warn("API Goobol injoignable ou déconnectée. Chargement des données de secours.");
        loadFallbackData();
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  // --- SYSTEME DE SECOURS (Si Apache ou MySQL est éteint) ---
  const loadFallbackData = () => {
    setCategoriesMenu([
      { id: 1, name: "Informatique & Bureau", submenus: [{id: 11, name: "PC Portables"}, {id: 12, name: "Accessoires réseau"}, {id: 13, name: "Stockage"}] },
      { id: 2, name: "Électronique", submenus: [{id: 21, name: "Audio & Casques"}, {id: 22, name: "Composants"}, {id: 23, name: "Téléphonie"}] },
      { id: 3, name: "Cuisine & Maison", submenus: [{id: 31, name: "Petit Électroménager"}, {id: 32, name: "Décoration"}] },
      { id: 4, name: "Mode & Vêtements", submenus: [{id: 41, name: "Hommes"}, {id: 42, name: "Femmes"}, {id: 43, name: "Chaussures"}] }
    ]);
    
    setHeroImages([
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2000",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000"
    ]);

    setProducts([
      { id: 1, title: "Apple MacBook Pro 14 pouces, Puce M2, 16Go RAM, 512Go SSD", price: 1999.00, rating: 4.9, reviews: 2341, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80", category: "Informatique", description: "Le MacBook Pro le plus puissant de sa génération." },
      { id: 2, title: "Casque Bluetooth à Réduction de Bruit Active Sony WH-1000XM4", price: 278.99, rating: 4.8, reviews: 15432, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80", category: "Électronique", description: "Qualité sonore supérieure avec réduction de bruit active intelligente." },
      { id: 3, title: "Machine à Café Expresso Automatique avec Broyeur, Écran Tactile", price: 349.50, rating: 4.6, reviews: 890, image: "https://images.unsplash.com/photo-1510227272981-87123e259b17?w=500&q=80", category: "Cuisine", description: "Préparez un café de barista parfait tous les matins." },
      { id: 4, title: "Montre Connectée Garmin Forerunner 245 Music - GPS et Cardio", price: 249.99, rating: 4.7, reviews: 4321, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", category: "Électronique", description: "Montre de sport avancée avec capteurs cardiaques intégrés." },
      { id: 5, title: "Sac à dos d'expédition étanche 45L style militaire", price: 89.90, rating: 4.5, reviews: 512, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", category: "Bagages", description: "Idéal pour les randonnées et déplacements intenses au Kivu." },
      { id: 6, title: "Kit d'éclairage solaire autonome Altech - 3 Lampes LED", price: 120.00, rating: 4.7, reviews: 310, image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500&q=80", category: "Électronique", description: "Kits complets de secours pour zones non-électrifiées." },
      { id: 7, title: "Clavier de gaming rétroéclairé mécanique RGB", price: 65.00, rating: 4.4, reviews: 180, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80", category: "Informatique", description: "Frappe rapide et rétroéclairage personnalisable." },
      { id: 8, title: "Chaussures de running haut confort - Sport Outdoor", price: 95.00, rating: 4.2, reviews: 89, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", category: "Mode", description: "Semelle respirante et amortissante." }
    ]);
    loadFallbackAds();
  };

  const loadFallbackAds = () => {
    setAdsDebut([
      { id: 1, type: 'quad', title: "Équipez votre bureau", category: "Informatique", linkText: "Voir plus",
        items: [
          { label: "PC Portables", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300", category: "PC Portables" },
          { label: "Écrans", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300", category: "Écrans" },
          { label: "Claviers", image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=300", category: "Claviers" },
          { label: "Souris", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300", category: "Souris" }
        ]
      },
      { id: 2, type: 'single', title: "Beauté et Soins", category: "Beauté", linkText: "Découvrir la boutique", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80" },
      { id: 3, type: 'single', title: "Offres du jour", category: "Ventes Flash", linkText: "Voir toutes les offres", image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=500&q=80" }
    ]);
    setAdsMilieu([
      { id: 4, type: 'single', title: "Essentiels Cuisine", category: "Cuisine", linkText: "Acheter maintenant", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&q=80" },
      { id: 5, type: 'quad', title: "Mode Tendances", category: "Mode", linkText: "Parcourir la mode",
        items: [
          { label: "T-Shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300", category: "T-Shirts" },
          { label: "Jeans", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300", category: "Jeans" },
          { label: "Chaussures", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300", category: "Chaussures" },
          { label: "Montres", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300", category: "Montres" }
        ]
      },
      { id: 6, type: 'single', title: "Sports et Loisirs", category: "Sport", linkText: "Découvrir", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80" }
    ]);
    setAdsFin([
      { id: 7, type: 'single', title: "Goobol Basics", category: "Basics", linkText: "Voir la collection", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
      { id: 8, type: 'single', title: "Livraison Rapide", category: "Prime", linkText: "En savoir plus", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80" },
      { id: 9, type: 'single', title: "Jeux Vidéos", category: "Jeux", linkText: "Acheter des jeux", image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=500&q=80" }
    ]);
  };

  // --- LOGIQUE PANIER ET CARROUSEL ---
  const cartTotalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartTotalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  useEffect(() => {
    let interval;
    if (currentView === 'home' && heroImages.length > 0) {
      interval = setInterval(() => setHeroIndex(prev => (prev + 1) % heroImages.length), 5000);
    }
    return () => clearInterval(interval);
  }, [currentView, heroImages]);

  const prevSlide = () => setHeroIndex(prev => (prev === 0 ? heroImages.length - 1 : prev - 1));
  const nextSlide = () => setHeroIndex(prev => (prev + 1) % heroImages.length);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '' || selectedCategory !== 'Toutes') setCurrentView('search');
    else setCurrentView('home');
  };

  const handleCategoryNav = (cat) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    setCurrentView('search');
    setIsSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchQuery = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory === 'Toutes' || p.category === selectedCategory;
      return matchQuery && matchCategory;
    });
  }, [searchQuery, selectedCategory, products]);

  const navigateTo = (view, product = null) => {
    setCurrentView(view);
    setSelectedProduct(product);
    setIsAddedToCart(false);
    window.scrollTo(0, 0);
  };

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 3000);
  };

  const updateCartQty = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, qty: newQty } : item));
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- FONCTION DE DEFILEMENT HORIZONTAL ---
  const scrollHorizontally = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-[#e3e6e6] flex items-center justify-center font-bold text-gray-500">Chargement de Goobol...</div>;
  }

  return (
    <div className="min-h-screen bg-[#e3e6e6] font-sans flex flex-col text-black antialiased">
      
      {currentView !== 'login' && (
        <>
          {/* HEADER (Barre supérieure complète) */}
          <header className="bg-[#131921] text-white flex flex-col lg:flex-row items-center p-2 gap-2 sticky top-0 z-40">
            <div className="flex items-center w-full lg:w-auto justify-between lg:mr-2">
              <div className="flex items-center">
                <button className="p-2 hover:border-white border border-transparent rounded cursor-pointer lg:hidden" onClick={() => setIsSidebarOpen(true)}><Menu size={24} /></button>
                <div className="flex items-center hover:border-white border border-transparent p-1 rounded cursor-pointer lg:ml-1" onClick={() => navigateTo('home')}>
                    <span className="text-2xl font-bold tracking-tighter mt-1 flex items-baseline">goobol<span className="text-[#ff9900] -ml-1 text-3xl leading-none">.</span></span>
                </div>
              </div>
              
              <div className="flex lg:hidden items-center gap-2">
                 <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight" onClick={() => navigateTo('login')}><span className="text-xs font-bold">Se connecter</span></div>
                 <div className="flex items-center p-2 relative cursor-pointer" onClick={() => navigateTo('cart')}><ShoppingCart size={24} /><span className="absolute top-0 right-0 bg-[#f08804] text-[#131921] font-bold rounded-full h-5 w-5 flex items-center justify-center text-[10px]">{cartTotalItems}</span></div>
              </div>
            </div>

            {/* Localisation */}
            <div className="hidden lg:flex flex-col hover:border-white border border-transparent p-1 px-2 rounded cursor-pointer min-w-max" onClick={() => setIsLocationModalOpen(true)}>
              <span className="text-gray-300 text-[10px] ml-4 leading-none">Livrer à</span>
              <div className="flex items-center font-bold text-xs leading-tight"><MapPin size={14} className="mr-1" />Goma, Nord-Kivu</div>
            </div>

            {/* Barre de recherche */}
            <form onSubmit={handleSearchSubmit} className="flex-1 flex w-full lg:w-auto mt-2 lg:mt-0 rounded-md overflow-hidden h-10 border-2 border-transparent focus-within:border-[#f08804] bg-white">
              <select className="bg-gray-100 text-black text-xs px-2 border-r border-gray-300 outline-none hidden md:block cursor-pointer hover:bg-gray-200" value={selectedCategory} onChange={(e) => handleCategoryNav(e.target.value)}>
                <option value="Toutes">Toutes</option>
                {categoriesMenu.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <input type="text" placeholder="Rechercher sur Goobol" className="flex-1 px-3 text-black text-xs outline-none w-full font-semibold" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <button type="submit" className="bg-[#febd69] hover:bg-[#f3a847] px-4 flex items-center justify-center text-black cursor-pointer"><Search size={18} /></button>
            </form>

            <div className="hidden lg:flex items-center gap-2 text-xs ml-2">
              <div className="flex flex-col hover:border-white border border-transparent p-1 rounded cursor-pointer leading-tight h-10 justify-center" onClick={() => navigateTo('login')}>
                <span className="text-[10px] font-normal font-sans text-gray-300">Bonjour, connectez-vous</span>
                <span className="font-bold flex items-center text-white">Comptes et listes <ChevronDown size={11} className="ml-1 text-gray-400" /></span>
              </div>
              <div className="flex items-center hover:border-white border border-transparent p-2 rounded cursor-pointer font-bold relative h-10" onClick={() => navigateTo('cart')}>
                <div className="relative flex items-center"><ShoppingCart size={28} className="text-white" /><span className="absolute top-[-5px] left-[12px] text-[#f08804] font-bold text-xs bg-[#131921] px-1 rounded">{cartTotalItems}</span></div>
                <span className="mt-2 hidden md:block ml-1">Panier</span>
              </div>
            </div>
          </header>

          {/* SOUS-NAVIGATION BASSE */}
          <nav className="bg-[#232f3e] text-white text-xs flex items-center px-4 py-1.5 overflow-x-auto whitespace-nowrap hide-scrollbar">
            <div className="flex items-center gap-1 hover:border-white border border-transparent p-1 rounded cursor-pointer font-bold mr-2" onClick={() => setIsSidebarOpen(true)}><Menu size={16} /> Toutes</div>
            {navItems.map((item, idx) => (
              <div key={idx} className="hover:border-white border border-transparent p-1 px-2 rounded cursor-pointer mx-1" onClick={() => navigateTo(item.path)}>
                {item.name}
              </div>
            ))}
          </nav>
        </>
      )}

      {/* ZONE DE CONTENU PRINCIPALE */}
      <main className="flex-1 w-full mx-auto relative pb-10">
        
        {/* RENDER PAGES CONDITIONALLY */}
        {currentView === 'login' && <Login navigateTo={navigateTo} />}
        {currentView === 'cart' && (
          <Cart 
            cartItems={cartItems} 
            cartTotalItems={cartTotalItems} 
            cartTotalPrice={cartTotalPrice} 
            updateCartQty={updateCartQty} 
            removeFromCart={removeFromCart} 
            navigateTo={navigateTo} 
          />
        )}
        {currentView === 'search' && (
          <SearchResults 
            filteredProducts={filteredProducts} 
            selectedCategory={selectedCategory} 
            searchQuery={searchQuery} 
            navigateTo={navigateTo} 
          />
        )}
        {currentView === 'product' && selectedProduct && (
          <ProductDetail 
            selectedProduct={selectedProduct} 
            isAddedToCart={isAddedToCart} 
            addToCart={addToCart} 
            navigateTo={navigateTo} 
          />
        )}

        {/* VUE ACCUEIL PRINCIPALE */}
        {currentView === 'home' && (
          <div className="w-full bg-[#e3e6e6]">
            
            {/* 1. Carrousel d'images promotionnelles (Hero Banner) */}
            <div className="relative w-full h-[220px] sm:h-[350px] md:h-[550px] overflow-hidden bg-gray-900 group">
                {heroImages.map((src, index) => (
                  <img 
                    key={index}
                    src={src} 
                    alt={`Hero ${index}`} 
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === heroIndex ? 'opacity-100' : 'opacity-0'}`} 
                  />
                ))}

                <button 
                  onClick={prevSlide}
                  className="absolute left-2 md:left-6 top-1/3 z-20 bg-black/10 hover:bg-black/30 text-white rounded-full p-2 transition-all"
                >
                  <ChevronLeft size={36} className="filter drop-shadow-lg" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-2 md:right-6 top-1/3 z-20 bg-black/10 hover:bg-black/30 text-white rounded-full p-2 transition-all"
                >
                  <ChevronRight size={36} className="filter drop-shadow-lg" />
                </button>

                <div className="absolute bottom-0 inset-x-0 h-32 md:h-64 bg-gradient-to-t from-[#e3e6e6] to-transparent z-10 pointer-events-none"></div>
            </div>

            {/* ================= 2. BLOC PUBLICITAIRE DE DÉBUT (Top) ================= */}
            <div className="relative z-20 -mt-16 md:-mt-64 px-4 md:px-8 max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-in fade-in duration-500">
              {adsDebut.map((ad) => <AdBlock key={ad.id} ad={ad} handleCategoryNav={handleCategoryNav} />)}
            </div>

            {/* ================= 3. PREMIÈRE GRILLE DE PRODUITS D'ACCUEIL (DÉFILANTE HORIZONTALE) ================= */}
            <div className="max-w-[1600px] mx-auto px-4 md:px-8 mb-8 relative z-20 group/row">
              <div className="bg-white p-5 shadow-sm border border-gray-200 rounded-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900 leading-tight">Les Meilleures Ventes sur Goobol</h2>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => scrollHorizontally(row1Ref, 'left')} 
                      className="p-1 bg-gray-100 hover:bg-gray-200 border rounded-full text-gray-700 outline-none transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button 
                      onClick={() => scrollHorizontally(row1Ref, 'right')} 
                      className="p-1 bg-gray-100 hover:bg-gray-200 border rounded-full text-gray-700 outline-none transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
                
                <div 
                  ref={row1Ref} 
                  className="flex gap-4 overflow-x-auto scroll-smooth hide-scrollbar pb-3"
                >
                  {products.slice(0, 8).map((p) => (
                    <div key={p.id} className="min-w-[240px] w-[240px] shrink-0">
                      <ProductCard product={p} navigateTo={navigateTo} addToCart={addToCart} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ================= 4. BLOC PUBLICITAIRE DU MILIEU (Middle) ================= */}
            <div className="max-w-[1600px] mx-auto px-4 md:px-8 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {adsMilieu.map((ad) => <AdBlock key={ad.id} ad={ad} handleCategoryNav={handleCategoryNav} />)}
            </div>

            {/* ================= 5. DEUXIÈME GRILLE DE PRODUITS D'ACCUEIL (DÉFILANTE HORIZONTALE) ================= */}
            <div className="max-w-[1600px] mx-auto px-4 md:px-8 mb-8 relative z-20 group/row">
              <div className="bg-white p-5 shadow-sm border border-gray-200 rounded-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-900 leading-tight">Nouveaux arrivages et Énergie Pro</h2>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => scrollHorizontally(row2Ref, 'left')} 
                      className="p-1 bg-gray-100 hover:bg-gray-200 border rounded-full text-gray-700 outline-none transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button 
                      onClick={() => scrollHorizontally(row2Ref, 'right')} 
                      className="p-1 bg-gray-100 hover:bg-gray-200 border rounded-full text-gray-700 outline-none transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
                
                <div 
                  ref={row2Ref} 
                  className="flex gap-4 overflow-x-auto scroll-smooth hide-scrollbar pb-3"
                >
                  {products.slice(2, 10).map((p) => (
                    <div key={p.id} className="min-w-[240px] w-[240px] shrink-0">
                      <ProductCard product={p} navigateTo={navigateTo} addToCart={addToCart} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ================= 6. BLOC PUBLICITAIRE DE FIN (Bottom) ================= */}
            <div className="max-w-[1600px] mx-auto px-4 md:px-8 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {adsFin.map((ad) => <AdBlock key={ad.id} ad={ad} handleCategoryNav={handleCategoryNav} />)}
            </div>

            {/* Section de suggestion de connexion basse */}
            <div className="bg-white border-y border-gray-200 py-8 flex flex-col items-center justify-center shadow-xs">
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

      {/* FOOTER */}
      {currentView !== 'login' && (
        <footer>
          <div 
            className="bg-[#37475a] hover:bg-[#485769] text-white text-center py-4 cursor-pointer text-sm font-medium transition-colors"
            onClick={scrollToTop}
          >
            Retour en haut de page
          </div>

          <div className="bg-[#232f3e] text-white py-10 px-4 md:px-10 border-b border-gray-700">
            <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold text-base mb-3">Apprenez à nous connaître</h3>
                <ul className="space-y-2 text-sm text-[#DDD] ">
                  <li className="hover:underline cursor-pointer">Carrières</li>
                  <li className="hover:underline cursor-pointer">Blog</li>
                  <li className="hover:underline cursor-pointer">À propos de Goobol</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-base mb-3">Gagnez de l'argent avec nous</h3>
                <ul className="space-y-2 text-sm text-[#DDD]">
                  <li className="hover:underline cursor-pointer">Vendez sur Goobol</li>
                  <li className="hover:underline cursor-pointer">Devenez affilié</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-base mb-3">Moyens de paiement</h3>
                <ul className="space-y-2 text-sm text-[#DDD]">
                  <li className="hover:underline cursor-pointer">Cartes bancaires</li>
                  <li className="hover:underline cursor-pointer">Paiement Mobile (M-Pesa, Airtel)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-base mb-3">Besoin d'aide ?</h3>
                <ul className="space-y-2 text-sm text-[#DDD]">
                  <li className="hover:underline cursor-pointer">Voir ou suivre vos commandes</li>
                  <li className="hover:underline cursor-pointer">Tarifs et options de livraison</li>
                  <li className="hover:underline cursor-pointer">Service Client</li>
                </ul>
              </div>
            </div>
          </div>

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

      {/* MENU LATÉRAL FLUIDE AVEC SOUS-MENUS ACCORDÉON */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/70 transition-opacity" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="relative bg-white w-[320px] h-full flex flex-col shadow-2xl z-50 animate-slideRight text-gray-800">
            
            <div className="bg-[#232f3e] text-white p-4 flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => { setIsSidebarOpen(false); navigateTo('login'); }}>
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-800"><User size={18} /></div>
              <div><p className="text-lg font-bold leading-tight">Bonjour, identifiez-vous</p></div>
            </div>

            <div className="flex-1 overflow-y-auto p-0">
              <h3 className="text-[17px] font-bold px-6 py-4">Tendances et Catégories</h3>
              <div className="border-b border-gray-300 pb-2">
                {categoriesMenu.map((cat, idx) => (
                  <div key={idx}>
                    <div 
                      className="px-6 py-3 hover:bg-gray-100 flex justify-between items-center cursor-pointer font-medium text-[15px]"
                      onClick={() => setExpandedCategory(expandedCategory === cat.id ? null : cat.id)}
                    >
                      {cat.name}
                      <ChevronDown className={`text-gray-500 transition-transform duration-300 ${expandedCategory === cat.id ? 'rotate-180' : ''}`} size={18} />
                    </div>
                    
                    {/* Les Sous-Menus Accordéon */}
                    <div className={`overflow-hidden transition-all duration-300 ${expandedCategory === cat.id ? 'max-h-96' : 'max-h-0'}`}>
                      <div className="bg-gray-50 py-2">
                        {cat.submenus && cat.submenus.map(sub => (
                          <div 
                            key={sub.id} 
                            className="px-10 py-2 text-sm text-gray-700 hover:bg-gray-200 cursor-pointer"
                            onClick={() => handleCategoryNav(sub.name)}
                          >
                            {sub.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => setIsSidebarOpen(false)} className="absolute top-4 -right-12 text-white p-2"><X size={30} /></button>
          </div>
        </div>
      )}

      {/* MODAL DE CONFIGURATION DE LA LOCALISATION */}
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
                onClick={() => { setIsLocationModalOpen(false); navigateTo('login'); }}
                className="bg-[#ffd814] hover:bg-[#f7ca00] text-black w-full py-1.5 rounded shadow-sm border border-[#fcd200]"
              >
                Connectez-vous pour voir vos adresses
              </button>

              <div className="flex items-center text-gray-400 text-xs my-2 before:flex-1 before:border-t before:border-gray-300 before:mr-2 after:flex-1 after:border-t after:border-gray-300 after:ml-2">
                ou expédier hors du pays
              </div>

              <select className="border border-gray-400 rounded w-full px-2 py-2 outline-none focus:border-[#e77600] bg-[#f0f2f2] cursor-pointer shadow-sm">
                <option>Congo, République Démocratique du</option>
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

      {/* STYLES INTERNES SPECIFIQUES */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slideRight { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        .animate-slideRight { animation: slideRight 0.3s ease-out forwards; }
      `}} />
    </div>
  );
}