import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, ShoppingCart, ShieldCheck, Truck, 
  RefreshCw, MapPin, ChevronRight, Plus, 
  Minus, Store, Info, CheckCircle2, AlertTriangle
} from 'lucide-react';

export default function DetailProduit() {
  // Produit simulé complet issu du catalogue Goobol
  const [product] = useState({
    id: "PRD-001",
    nom: "Générateur de Secours 5KVA - Diesel Silencieux Automatique",
    categorie: "Électronique & Énergie",
    prix: 1200,
    ancienPrix: 1350,
    note: 5,
    avisCompte: 38,
    stock: 4,
    images: [
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=80"
    ],
    vendeur: {
      nom: "Altech Énergie Sarl",
      id: "VND-842",
      plan: "pro", // Détermine le badge certifié
      localisation: "Goma, Av. Les Volcans"
    },
    caracteristiques: [
      { clé: "Puissance Maximale", valeur: "5.5 KVA" },
      { clé: "Type de Carburant", valeur: "Diesel" },
      { clé: "Niveau Sonore", valeur: "65 dB (Silencieux)" },
      { clé: "Système de Démarrage", valeur: "Électrique / Automatique ATS" },
      { clé: "Poids à sec", valeur: "145 kg" }
    ],
    description: "Ce générateur de secours industriel de 5KVA est conçu pour pallier efficacement aux coupures de courant de moyenne et longue durée. Équipé d'un capotage insonorisé de haute qualité et d'un système de démarrage automatique (ATS), il prend le relais en moins de 8 secondes pour protéger vos équipements informatiques, serveurs ou installations domestiques."
  });

  // États locaux de la fiche
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');

  // Fonctions de modification de quantité
  const incrementQty = () => { if (quantity < product.stock) setQuantity(quantity + 1); };
  const decrementQty = () => { if (quantity > 1) setQuantity(quantity - 1); };

  return (
    <div className="min-h-screen bg-white font-sans text-[#111] antialiased">
      
      {/* FIL D'ARIANE (BREADCRUMB) */}
      <nav className="bg-gray-50 border-b border-gray-200 px-6 py-3 text-xs text-gray-500 flex items-center gap-2">
        <Link to="/" className="hover:underline hover:text-orange-600">Accueil</Link>
        <ChevronRight size={12} />
        <span className="hover:underline cursor-pointer">{product.categorie}</span>
        <ChevronRight size={12} />
        <span className="text-gray-800 font-medium truncate max-w-xs md:max-w-md">{product.nom}</span>
      </nav>

      {/* CONTENEUR PRINCIPAL DE LA FICHE */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= BLOC GAUCHE : GALERIE IMAGES (4 COLONNES) ================= */}
          <div className="lg:col-span-5 flex flex-col md:flex-row-reverse gap-4">
            {/* Image principale affichée */}
            <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-center h-80 sm:h-[400px] overflow-hidden">
              <img src={selectedImage} alt={product.nom} className="object-contain w-full h-full transition-all duration-300" />
            </div>

            {/* Liste des miniatures verticales */}
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible justify-center md:justify-start">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 border-2 bg-white rounded-lg overflow-hidden p-1 transition-all ${selectedImage === img ? 'border-orange-500 shadow-sm' : 'border-gray-200 hover:border-gray-400'}`}
                >
                  <img src={img} alt="miniature" className="w-full h-full object-cover rounded" />
                </button>
              ))}
            </div>
          </div>

          {/* ================= BLOC CENTRAL : DESCRIPTIFS & TITRES (4 COLONNES) ================= */}
          <div className="lg:col-span-4 space-y-4">
            <div className="border-b pb-4 space-y-2">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-gray-900 leading-tight">
                {product.nom}
              </h1>
              
              {/* Note et Boutique émettrice */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="flex items-center text-orange-400 gap-0.5">
                  {[...Array(product.note)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  <span className="text-[#0066c0] font-semibold ml-1 hover:underline cursor-pointer">{product.avisCompte} évaluations</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-gray-500 font-medium">ID Réf: <span className="font-mono font-bold text-gray-700">{product.id}</span></span>
              </div>
            </div>

            {/* Bloc Vendeur Lié */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-start gap-3">
              <Store className="text-slate-500 shrink-0 mt-0.5" size={18} />
              <div className="text-xs space-y-1">
                <div className="text-gray-400 font-bold uppercase text-[10px]">Expédié et vendu par</div>
                <div className="font-bold text-gray-800 flex items-center gap-1 text-sm">
                  {product.vendeur.nom}
                  {product.vendeur.plan === 'pro' && (
                    <span className="text-emerald-600 flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] font-black tracking-wide">
                      <ShieldCheck size={12}/> CERTIFIÉ
                    </span>
                  )}
                </div>
                <p className="text-gray-500 font-medium flex items-center gap-1"><MapPin size={12}/> {product.vendeur.localisation}</p>
              </div>
            </div>

            {/* Descriptif court */}
            <div className="text-xs text-gray-600 leading-relaxed space-y-2">
              <h3 className="font-bold text-gray-800 uppercase tracking-wide text-[11px]">À propos de cet article :</h3>
              <p>{product.description}</p>
            </div>
          </div>

          {/* ================= BLOC DROIT : ENCADRÉ D'ACHAT / BUY BOX (3 COLONNES) ================= */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-4 sticky top-20">
            
            {/* Affichage des Tarifs */}
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-gray-900 font-mono">{product.prix},00</span>
                <span className="text-base font-bold text-gray-900">$</span>
              </div>
              {product.ancienPrix && (
                <p className="text-xs text-gray-400 line-through font-mono">Ancien prix: {product.ancienPrix},00 $</p>
              )}
            </div>

            {/* Disponibilité du stock physique */}
            <div className="text-xs">
              {product.stock > 0 ? (
                <div className="space-y-1">
                  <p className="text-emerald-700 font-extrabold flex items-center gap-1">
                    <CheckCircle2 size={14}/> En stock actuellement.
                  </p>
                  <p className="text-gray-500 font-medium">Il reste seulement {product.stock} unités répertoriées.</p>
                </div>
              ) : (
                <p className="text-rose-600 font-bold flex items-center gap-1">
                  <AlertTriangle size={14}/> Épuisé chez ce vendeur.
                </p>
              )}
            </div>

            {/* Sélecteur de Quantité Style Pro */}
            {product.stock > 0 && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-600">Quantité à commander :</label>
                <div className="flex items-center w-28 bg-gray-100 border border-gray-300 rounded-lg overflow-hidden h-9">
                  <button onClick={decrementQty} className="w-9 h-full flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-600"><Minus size={14}/></button>
                  <span className="flex-1 text-center font-bold text-sm text-gray-800 font-mono">{quantity}</span>
                  <button onClick={incrementQty} className="w-9 h-full flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-600"><Plus size={14}/></button>
                </div>
              </div>
            )}

            {/* Boutons d'engagements financiers */}
            <div className="space-y-2 pt-2">
              <button 
                disabled={product.stock === 0}
                className="w-full bg-orange-400 hover:bg-orange-500 text-[#131921] font-bold py-2.5 rounded-lg shadow-sm transition-colors text-xs flex items-center justify-center gap-2 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={16}/> Ajouter au panier Goobol
              </button>
              <button 
                disabled={product.stock === 0}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 rounded-lg shadow-sm transition-colors text-xs disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                Acheter cet article maintenant
              </button>
            </div>

            {/* Lignes de réassurance technique (Livraison locale) */}
            <div className="pt-4 border-t border-gray-100 space-y-2.5 text-[11px] text-gray-500 font-medium">
              <div className="flex items-start gap-2">
                <Truck size={14} className="text-gray-400 mt-0.5 shrink-0" />
                <div>Livraison directe ou retrait comptoir disponible à <span className="font-bold text-gray-800">Goma</span>.</div>
              </div>
              <div className="flex items-start gap-2">
                <RefreshCw size={14} className="text-gray-400 mt-0.5 shrink-0" />
                <div>Retour ou vérification de conformité sous 48h auprès de la structure d'administration.</div>
              </div>
            </div>

          </div>
        </div>

        {/* ================= BLOC BAS : CARACTÉRISTIQUES TECHNIQUES AVANCÉES ================= */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="flex border-b border-gray-200 text-xs font-bold uppercase tracking-wider mb-4">
            <button 
              onClick={() => setActiveTab('specs')} 
              className={`pb-3 px-4 border-b-2 transition-all ${activeTab === 'specs' ? 'border-orange-500 text-gray-900' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
            >
              Spécifications Matérielles
            </button>
          </div>

          {activeTab === 'specs' && (
            <div className="max-w-2xl bg-gray-50 rounded-xl border p-4 shadow-sm overflow-hidden animate-in fade-in duration-200">
              <table className="w-full text-xs text-left">
                <tbody>
                  {product.caracteristiques.map((item, idx) => (
                    <tr key={idx} className={idx !== product.caracteristiques.length - 1 ? "border-b border-gray-200" : ""}>
                      <td className="py-3 px-4 font-bold text-gray-500 w-1/3 bg-gray-100/50">{item.clé}</td>
                      <td className="py-3 px-4 text-gray-800 font-semibold">{item.valeur}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}