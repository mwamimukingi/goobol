import React, { useState, useEffect, useCallback } from 'react';
import { 
  Menu, X, User, ShoppingBag, Search, MapPin, 
  ChevronDown, ChevronRight, ChevronUp, ArrowLeft, 
  Globe, Bell, ShieldCheck, Zap, Star, Sparkles, Send, Bot, Loader2
} from 'lucide-react';

// --- CONFIGURATION GEMINI API ---
const apiKey = ""; // La clé est fournie par l'environnement d'exécution

// --- DONNÉES ET CONFIGURATION ---

const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80",
    title: "Ventes Flash de la Semaine",
    subtitle: "Jusqu'à -50% sur l'électronique",
    color: "from-blue-900/80"
  },
  {
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
    title: "Nouvelle Collection Mode",
    subtitle: "Le style n'attend pas",
    color: "from-purple-900/80"
  },
  {
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80",
    title: "Tout pour votre Maison",
    subtitle: "Décoration et Cuisine premium",
    color: "from-emerald-900/80"
  }
];

const ALL_PRODUCTS = [
  { id: 1, name: "MacBook Pro M3", category: "Électronique", price: 1299, image: "https://images.unsplash.com/photo-1517336714460-45788a1f4e8d?w=400", section: "tech" },
  { id: 2, name: "Sony WH-1000XM5", category: "Électronique", price: 349, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", section: "tech" },
  { id: 3, name: "Air Fryer XL", category: "Maison", price: 150, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400", section: "home" },
  { id: 4, name: "Machine à Café", category: "Maison", price: 89, image: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=400", section: "home" },
  { id: 5, name: "iPhone 15 Pro", category: "Électronique", price: 999, image: "https://images.unsplash.com/photo-1695048133142-1a20484d256e?w=400", section: "tech" },
  { id: 6, name: "Canapé Scandinave", category: "Mobilier", price: 450, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400", section: "home" }
];

const MENU_DATA = [
  {
    id: 'trending',
    title: 'Tendances',
    items: [
      { name: 'Meilleures Ventes', link: '#' },
      { name: 'Nouveautés', link: '#' }
    ]
  },
  {
    id: 'departments',
    title: 'Rayons',
    items: [
      { name: 'Électronique', hasSubmenu: true, submenu: { title: 'Tech', items: ['Audio', 'PC', 'Phones'] } },
      { name: 'Maison', hasSubmenu: true, submenu: { title: 'Home', items: ['Cuisine', 'Meubles'] } }
    ]
  }
];

// --- COMPOSANTS ---

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuStack, setMenuStack] = useState([{ title: 'Accueil Goobol', items: MENU_DATA }]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [location, setLocation] = useState("Localisation en cours...");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // IA State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiChat, setAiChat] = useState([{ role: 'bot', text: 'Bonjour ! Je suis l\'assistant ✨ Goobol AI. Comment puis-je vous aider dans vos achats aujourd\'hui ?' }]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Gestion du défilement pour effets header
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Géolocalisation automatique
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}`);
            const data = await res.json();
            const city = data.address.city || data.address.town || data.address.village || "Goma";
            setLocation(`Livraison à ${city}, RDC`);
          } catch (e) {
            setLocation("Goma, Nord-Kivu");
          }
        },
        () => setLocation("Goma, Nord-Kivu")
      );
    }
  }, []);

  // Recherche en temps réel
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = ALL_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Carousel Automatique
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // --- FONCTION IA GEMINI ---
  const askGemini = async (query) => {
    if (!query.trim()) return;
    
    setIsAiLoading(true);
    const newChat = [...aiChat, { role: 'user', text: query }];
    setAiChat(newChat);
    setAiMessage("");

    const systemPrompt = `Tu es l'assistant de shopping intelligent de Goobol.cd, le leader du e-commerce en RDC. 
    Ton but est d'aider les clients à trouver des produits. Voici notre catalogue actuel: ${JSON.stringify(ALL_PRODUCTS)}. 
    Réponds de manière amicale, concise et encourage l'achat sur Goobol. Utilise des emojis.`;

    let retries = 0;
    const maxRetries = 5;

    const callApi = async () => {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: query }] }],
            systemInstruction: { parts: [{ text: systemPrompt }] }
          })
        });
        
        if (!response.ok) throw new Error('API error');
        
        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        setAiChat([...newChat, { role: 'bot', text: text || "Désolé, je n'ai pas pu traiter votre demande." }]);
      } catch (error) {
        if (retries < maxRetries) {
          const delay = Math.pow(2, retries) * 1000;
          retries++;
          setTimeout(callApi, delay);
        } else {
          setAiChat([...newChat, { role: 'bot', text: "Oups ! J'ai un petit problème de connexion. Veuillez réessayer dans un instant." }]);
        }
      } finally {
        setIsAiLoading(false);
      }
    };

    callApi();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#0f1111] font-sans selection:bg-yellow-200">
      
      {/* --- WIDGET IA ✨ --- */}
      <div className={`fixed bottom-6 right-6 z-[2000] flex flex-col items-end gap-4`}>
        {isAiOpen && (
          <div className="w-[350px] h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            <div className="bg-[#131921] text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="bg-yellow-500 p-1.5 rounded-lg">
                  <Bot size={20} className="text-black" />
                </div>
                <span className="font-bold">Assistant ✨ Goobol AI</span>
              </div>
              <button onClick={() => setIsAiOpen(false)}><X size={20} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {aiChat.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                    ? 'bg-yellow-500 text-black font-medium rounded-tr-none shadow-sm' 
                    : 'bg-white text-gray-800 rounded-tl-none border border-gray-100 shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-yellow-600" />
                    <span className="text-xs text-gray-400">L'IA réfléchit...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 border-t bg-white">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && askGemini(aiMessage)}
                  placeholder="Posez une question à l'IA..."
                  className="flex-1 px-4 py-2 bg-gray-100 rounded-xl text-sm outline-none focus:ring-2 ring-yellow-400 transition-all"
                />
                <button 
                  onClick={() => askGemini(aiMessage)}
                  className="bg-yellow-500 p-2.5 rounded-xl hover:bg-yellow-600 transition-colors shadow-lg shadow-yellow-500/20"
                >
                  <Send size={18} className="text-black" />
                </button>
              </div>
            </div>
          </div>
        )}
        
        <button 
          onClick={() => setIsAiOpen(!isAiOpen)}
          className={`group flex items-center gap-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-black px-6 py-4 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all ${isAiOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        >
          <Sparkles className="group-hover:animate-pulse" />
          BESOIN D'AIDE ? ✨
        </button>
      </div>

      {/* OVERLAY MENU */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000] transition-opacity duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={toggleMenu}
      />

      {/* SIDEBAR DYNAMIQUE */}
      <div className={`fixed top-0 left-0 h-full w-[320px] bg-white z-[1001] transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) shadow-2xl flex flex-col ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="bg-[#232f3e] text-white p-6 pt-10 relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 p-0.5">
                  <div className="w-full h-full rounded-full bg-[#232f3e] flex items-center justify-center">
                    <User size={24} />
                  </div>
               </div>
               <div>
                  <p className="text-xs opacity-80 leading-none">Bonjour,</p>
                  <span className="text-lg font-bold">Mwami</span>
               </div>
            </div>
            <button onClick={toggleMenu} className="hover:rotate-90 transition-transform p-1"><X size={24} /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {menuStack.length > 1 && (
            <button onClick={() => setMenuStack(menuStack.slice(0, -1))} className="w-full flex items-center gap-3 p-4 bg-gray-50 border-b font-bold hover:bg-gray-100 transition-colors">
              <ArrowLeft size={18} /> RETOUR
            </button>
          )}
          <div className="p-5">
            <h3 className="text-gray-400 text-[11px] font-black uppercase tracking-widest mb-4">{menuStack[menuStack.length-1].title}</h3>
            <ul className="space-y-1">
              {menuStack[menuStack.length-1].items.map((section, idx) => (
                <div key={idx}>
                  {section.items ? (
                    <div className="mb-4">
                      <h4 className="px-3 py-2 text-sm font-bold text-gray-900 uppercase">{section.name || section.title}</h4>
                      {section.items.map((item, i) => (
                        <li 
                          key={i} 
                          onClick={() => item.hasSubmenu ? setMenuStack([...menuStack, item.submenu]) : toggleMenu()}
                          className="flex justify-between items-center px-3 py-3 hover:bg-yellow-50 rounded-lg cursor-pointer transition-all group"
                        >
                          <span className="text-[15px] group-hover:translate-x-1 transition-transform">{item.name}</span>
                          {item.hasSubmenu && <ChevronRight size={16} className="text-gray-400" />}
                        </li>
                      ))}
                    </div>
                  ) : (
                    <li className="px-3 py-3 hover:bg-yellow-50 rounded-lg cursor-pointer transition-all border-b border-gray-50">{section}</li>
                  )}
                </div>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* --- HEADER PRINCIPAL --- */}
      <header className="sticky top-0 z-50">
        <div className="bg-[#131921] h-[60px] flex items-center px-3 gap-2 text-white">
          {/* Logo */}
          <div 
            className="p-2 border border-transparent hover:border-white cursor-pointer h-[50px] flex items-center shrink-0"
            onClick={resetAllFilters}
          >
             <div className="flex flex-col leading-none mt-1">
                <span className="text-2xl font-bold tracking-tighter">amazon<span className="text-[#febd69] font-normal text-sm">.cd</span></span>
             </div>
          </div>

          {/* Location */}
          <div className="hidden lg:flex items-center p-2 border border-transparent hover:border-white cursor-pointer shrink-0">
            <MapPin size={18} className="mt-2 mr-1" />
            <div className="text-[12px] leading-tight">
              <p className="text-[#CCCCCC]">Livrer à</p>
              <p className="font-bold whitespace-nowrap">Congo, République démocra...</p>
            </div>
          </div>

          {/* Barre de Recherche */}
          <div className="flex flex-grow h-10 mx-2 shadow-[0_0_0_2px_transparent] focus-within:shadow-[0_0_0_2px_#f3a847] rounded-md transition-shadow">
            <select 
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="bg-[#f3f3f3] text-[#555] text-[12px] px-3 rounded-l-md border-r border-gray-300 cursor-pointer outline-none hover:bg-[#e3e3e3] max-w-[150px] truncate"
            >
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <div className="relative flex-grow">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-full px-3 text-black text-[15px] outline-none" 
                placeholder="Rechercher Amazon.cd"
              />
              {searchQuery && (
                  <button 
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black"
                    onClick={() => setSearchQuery("")}
                  >
                    <X size={18} />
                  </button>
              )}
            </div>
            <div className="bg-[#febd69] hover:bg-[#f3a847] flex items-center justify-center w-[45px] rounded-r-md cursor-pointer transition-colors">
              <Search size={24} className="text-[#333]" />
            </div>
          </div>

          {/* Language */}
          <div className="hidden md:flex items-center p-2 border border-transparent hover:border-white cursor-pointer font-bold text-[14px] shrink-0">
             <span>FR</span> <ChevronDown size={12} className="ml-1 text-gray-400" />
          </div>

          {/* Account & Lists */}
          <div 
            className="relative p-2 border border-transparent hover:border-white cursor-pointer shrink-0"
            onMouseEnter={() => setIsAccountMenuOpen(true)}
            onMouseLeave={() => setIsAccountMenuOpen(false)}
          >
            <div className="text-[12px] leading-tight">
              <p>Bonjour, Identifiez-vous</p>
              <p className="font-bold flex items-center">Compte et listes <ChevronDown size={12} className="ml-1 text-gray-400" /></p>
            </div>
            
            {/* Dropdown Menu Complet */}
            {isAccountMenuOpen && (
                <div className="absolute top-full right-[-50px] w-[480px] bg-white text-[#111] shadow-[0_4px_12px_rgba(0,0,0,0.15)] rounded-sm p-0 z-[100] border border-gray-200 cursor-default">
                    <div className="absolute top-[-8px] right-[65px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"></div>
                    <div className="p-5 text-center border-b border-gray-100">
                        <button className="bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] w-[200px] py-1.5 rounded-sm text-[13px] shadow-sm hover:from-[#f5d78e]">Identifiez-vous</button>
                        <p className="text-[11px] mt-2">Nouveau client ? <span className="text-[#0066c0] hover:text-[#c45500] hover:underline cursor-pointer">Commencez ici.</span></p>
                    </div>
                    <div className="flex p-5 text-[13px]">
                        <div className="w-1/2 border-r border-gray-100 pr-4">
                            <p className="font-bold mb-2">Vos Listes</p>
                            <ul className="space-y-1 text-gray-700">
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Créer une liste</li>
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Trouver une liste ou un registre</li>
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Liste de mariage</li>
                            </ul>
                        </div>
                        <div className="w-1/2 pl-6">
                            <p className="font-bold mb-2">Votre Compte</p>
                            <ul className="space-y-1 text-gray-700">
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Compte</li>
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Commandes</li>
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Recommandations</li>
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Historique de navigation</li>
                                <li className="hover:text-[#c45500] hover:underline cursor-pointer">Vos préférences d'achat</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
          </div>

          {/* Orders */}
          <div className="hidden sm:block p-2 border border-transparent hover:border-white cursor-pointer shrink-0">
            <div className="text-[12px] leading-tight">
              <p>Retours</p>
              <p className="font-bold">et commandes</p>
            </div>
          </div>

          {/* Cart */}
          <div className="flex items-end p-2 border border-transparent hover:border-white cursor-pointer relative shrink-0">
            <div className="relative">
              <span className="absolute top-[-5px] left-[13px] text-[#f08804] font-bold text-[16px]">{cart.length}</span>
              <ShoppingCart size={34} />
            </div>
            <span className="font-bold text-[14px] mb-1 ml-1">Panier</span>
          </div>
        </div>

        {/* Subnav */}
        <div className="bg-[#232f3e] h-[39px] flex items-center px-4 space-x-4 text-white text-[14px]">
          <div 
            className="flex items-center font-bold cursor-pointer hover:outline outline-1 outline-white p-1 h-full"
            onClick={() => setIsSidebarMenuOpen(true)}
          >
            <Menu size={20} className="mr-1" /> Tous
          </div>
          <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Offres du jour</span>
          <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Service client</span>
          <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Vendre</span>
          <span className="cursor-pointer hover:outline outline-1 outline-white p-1 whitespace-nowrap">Cartes-cadeaux</span>
        </div>
      </header>

      {/* SECTION HERO (CAROUSEL) */}
      <section className="relative h-[450px] md:h-[550px] w-full overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}
          >
            <img src={slide.image} className="w-full h-full object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} to-transparent flex flex-col justify-center px-12 md:px-24 text-white`}>
              <div className={`transition-all duration-700 delay-300 transform ${idx === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-black uppercase mb-4 inline-block">Offre Limitée</span>
                <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight drop-shadow-lg">{slide.title}</h1>
                <p className="text-xl md:text-2xl font-medium mb-8 opacity-90 italic">{slide.subtitle}</p>
                <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-4 rounded-xl font-black shadow-2xl transition-all transform hover:scale-105 active:scale-95 uppercase tracking-widest text-sm">
                  Acheter Maintenant
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Indicateurs de Slide */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === currentSlide ? 'w-10 bg-yellow-400' : 'w-2 bg-white/40'}`}
            />
          ))}
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="relative -mt-20 z-20 w-full px-6 space-y-8">
        
        {/* GRILLE DE CATÉGORIES ET PUBS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          
          {/* Carte Produit Dynamique */}
          <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow group">
            <h2 className="text-2xl font-black mb-4 border-l-4 border-yellow-500 pl-4">Électronique</h2>
            <div className="grid grid-cols-2 gap-4">
               {ALL_PRODUCTS.filter(p => p.section === 'tech').slice(0, 4).map(p => (
                 <div key={p.id} className="cursor-pointer" onClick={() => {
                   setIsAiOpen(true);
                   askGemini(`Donne-moi une fiche technique détaillée ✨ pour le ${p.name}`);
                 }}>
                    <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-2 relative">
                       <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                       <div className="absolute top-2 right-2 bg-white/90 p-1 rounded-full shadow-sm"><Star size={12} className="text-yellow-500 fill-current" /></div>
                    </div>
                    <p className="text-xs font-bold truncate">{p.name}</p>
                    <p className="text-[10px] text-green-600 font-black">{p.price}$</p>
                    <button className="mt-1 text-[9px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">✨ Détails IA</button>
                 </div>
               ))}
            </div>
            <button className="mt-6 text-sm font-bold text-[#007185] hover:text-orange-600 transition-colors flex items-center gap-1">Voir tout le catalogue <ChevronRight size={16}/></button>
          </div>

          {/* BANNIÈRE PUB 1 */}
          <div className="bg-gradient-to-br from-indigo-600 to-blue-800 rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-end min-h-[300px]">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl" />
            <div className="relative z-10">
              <ShieldCheck className="text-yellow-400 mb-4" size={48} />
              <h3 className="text-2xl font-black mb-2">Goobol Garantie</h3>
              <p className="text-sm opacity-80 mb-6">Tous vos achats sont protégés contre les défauts et la livraison non-conforme.</p>
              <button className="w-full py-3 bg-white text-blue-900 rounded-lg font-black text-xs uppercase tracking-tighter hover:bg-yellow-400 transition-colors">En savoir plus</button>
            </div>
          </div>

          {/* Carte Maison */}
          <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow">
            <h2 className="text-2xl font-black mb-4 border-l-4 border-orange-500 pl-4">Maison & Déco</h2>
            <div className="grid grid-cols-2 gap-4">
               {ALL_PRODUCTS.filter(p => p.section === 'home').slice(0, 4).map(p => (
                 <div key={p.id} className="cursor-pointer group" onClick={() => {
                  setIsAiOpen(true);
                  askGemini(`Explique-moi pourquoi le produit "${p.name}" est un excellent choix pour ma maison ✨`);
                }}>
                    <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-2">
                       <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-xs font-bold truncate">{p.name}</p>
                    <button className="mt-1 text-[9px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">✨ Pourquoi ce choix ?</button>
                 </div>
               ))}
            </div>
          </div>

          {/* BANNIÈRE PUB 2 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col p-6">
            <h2 className="text-2xl font-black mb-2">Goobol Business</h2>
            <p className="text-gray-500 text-sm mb-6">Réductions exclusives pour les professionnels de Goma.</p>
            <div className="flex-1 bg-yellow-50 rounded-xl p-4 border-2 border-dashed border-yellow-200 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <Zap size={32} />
              </div>
              <p className="font-black text-lg">Économisez 15%</p>
              <p className="text-[10px] uppercase font-bold text-gray-400">Sur votre 1ère commande</p>
            </div>
          </div>

        </div>

        {/* SECTION ADVERTISING LARGE */}
        <div className="w-full h-[180px] bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-3xl p-8 flex items-center justify-between overflow-hidden relative shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-white leading-none">LIVRAISON GRATUITE</h2>
            <p className="text-white/90 text-lg font-bold mt-2 italic">Dès 50$ d'achat partout dans le Nord-Kivu !</p>
          </div>
          <button className="relative z-10 bg-white text-orange-600 px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-gray-100 transition-all uppercase text-sm tracking-widest">Profiter maintenant</button>
        </div>

      </main>

      {/* FOOTER PREMIUM */}
      <footer className="bg-[#232f3e] text-white mt-20 w-full overflow-hidden">
        <button onClick={() => window.scrollTo({top:0, behavior:'smooth'})} className="w-full py-5 bg-[#37475a] hover:bg-[#485769] transition-all flex flex-col items-center group">
          <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          <span className="text-[11px] font-black uppercase tracking-widest mt-1">Retour en haut</span>
        </button>

        <div className="max-w-7xl mx-auto px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-12 border-b border-white/10">
          <div className="space-y-4">
            <h4 className="font-black text-sm text-yellow-500 uppercase tracking-widest">Découvrir</h4>
            {["Qui sommes-nous", "Nos services", "Devenir Partenaire", "Blog Goobol"].map(l => <a key={l} href="#" className="block text-sm opacity-70 hover:opacity-100 hover:translate-x-1 transition-all">{l}</a>)}
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-sm text-yellow-500 uppercase tracking-widest">Paiements</h4>
            {["M-Pesa", "Airtel Money", "Visa/Mastercard", "Cash à la livraison"].map(l => <a key={l} href="#" className="block text-sm opacity-70 hover:opacity-100 hover:translate-x-1 transition-all">{l}</a>)}
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-sm text-yellow-500 uppercase tracking-widest">Support</h4>
            {["Centre d'aide", "Suivre un colis", "Retours & Remboursements", "Contactez-nous"].map(l => <a key={l} href="#" className="block text-sm opacity-70 hover:opacity-100 hover:translate-x-1 transition-all">{l}</a>)}
          </div>
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-baseline mb-2">
              <span className="text-3xl font-black tracking-tighter">goobol</span>
              <span className="text-sm font-black text-yellow-500">.cd</span>
            </div>
            <p className="text-xs opacity-60 leading-relaxed">Le premier site e-commerce de la RDC, fièrement développé à Goma pour l'excellence de notre pays.</p>
            <div className="flex gap-4 mt-2">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black cursor-pointer transition-all"><Globe size={20}/></div>
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-black cursor-pointer transition-all"><Bell size={20}/></div>
            </div>
          </div>
        </div>

        <div className="bg-[#131921] py-12 px-6 flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-8 text-[11px] font-black text-gray-500 uppercase tracking-widest mb-8">
            <a href="#" className="hover:text-white transition-colors">Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Vie Privée</a>
            <a href="#" className="hover:text-white transition-colors">Accessibilité</a>
          </div>
          <p className="text-[10px] text-gray-600 font-medium italic">© 2026 Goobol.cd - Projet Académique ISC Goma - Mwami & Team</p>
        </div>
      </footer>

      {/* STYLES ADDITIONNELS */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap');
        
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }
      `}} />

    </div>
  );
};

export default App;


