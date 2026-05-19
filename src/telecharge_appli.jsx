import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Share2, 
  ShieldCheck, 
  Zap, 
  Smartphone, 
  Globe, 
  ChevronRight, 
  Palette,
  Truck,
  ArrowRight,
  Star
} from 'lucide-react';

const LandingPage = () => {
  const [primaryColor, setPrimaryColor] = useState('#3b82f6'); // Bleu par défaut

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg" style={{ backgroundColor: primaryColor }}>G</div>
            <span className="text-2xl font-black tracking-tighter">GOOBOL</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#concept" className="hover:text-slate-900 transition-colors">Concept</a>
            <a href="#vendeurs" className="hover:text-slate-900 transition-colors">Vendre</a>
            <a href="#securite" className="hover:text-slate-900 transition-colors">Sécurité</a>
          </div>
          <button 
            className="px-6 py-2.5 rounded-full text-white font-bold shadow-lg shadow-blue-500/20 transition-transform active:scale-95"
            style={{ backgroundColor: primaryColor }}
          >
            Télécharger l'App
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold text-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              Disponible maintenant à Goma & RDC
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
              Achetez ensemble, <br />
              <span style={{ color: primaryColor }}>payez moins cher.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Goobol transforme le commerce en RDC. Partagez vos produits favoris, faites baisser les prix avec vos amis et faites-vous livrer en toute sécurité.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all">
                <Smartphone size={20} /> App Store
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all">
                <Zap size={20} /> Play Store
              </button>
            </div>
          </div>
          
          <div className="relative">
            {/* Simulation de l'App sur Smartphone */}
            <div className="relative z-10 w-[280px] mx-auto border-[8px] border-slate-900 rounded-[3rem] h-[580px] bg-white shadow-2xl overflow-hidden">
               <div className="h-6 w-32 bg-slate-900 mx-auto rounded-b-2xl mb-4"></div>
               <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: primaryColor }}></div>
                    <div className="flex gap-1 text-[10px] font-bold">
                       <span className="bg-yellow-100 px-2 py-0.5 rounded">8,4k Pts</span>
                    </div>
                  </div>
                  <div className="w-full h-40 bg-slate-100 rounded-2xl flex items-center justify-center">
                    <ShoppingBag size={48} className="text-slate-300" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-3/4 bg-slate-100 rounded"></div>
                    <div className="h-3 w-1/2 bg-slate-100 rounded"></div>
                  </div>
                  <div className="pt-4 space-y-3">
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full w-2/3" style={{ backgroundColor: primaryColor }}></div>
                    </div>
                    <button className="w-full py-3 rounded-xl text-white text-xs font-bold" style={{ backgroundColor: primaryColor }}>
                      PARTAGER POUR RÉDUIRE LE PRIX
                    </button>
                  </div>
               </div>
            </div>
            {/* Éléments flottants décoratifs */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[400px] bg-gradient-to-tr from-blue-100 to-purple-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          </div>
        </div>
      </section>

      {/* Feature Section: Personnalisation (Votre table 21) */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black mb-4">Votre application, vos couleurs</h2>
            <p className="text-slate-600 italic">"Goobol s'adapte à votre style. Choisissez votre thème directement dans vos paramètres."</p>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#0f172a'].map(color => (
              <button 
                key={color}
                onClick={() => setPrimaryColor(color)}
                className={`w-14 h-14 rounded-2xl border-4 transition-all scale-100 hover:scale-110 ${primaryColor === color ? 'border-white ring-4 shadow-xl' : 'border-transparent'}`}
                style={{ backgroundColor: color, ringColor: color }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid (Modules de votre DB) */}
      <section id="concept" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4 p-8 rounded-3xl bg-white border border-slate-100 hover:shadow-xl transition-all">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Share2 size={28} />
            </div>
            <h3 className="text-xl font-bold">Système Viral "Poids"</h3>
            <p className="text-slate-500 leading-relaxed">Plus vous partagez de liens, plus votre "Poids Goobol" augmente, débloquant des réductions incroyables.</p>
          </div>
          <div className="space-y-4 p-8 rounded-3xl bg-white border border-slate-100 hover:shadow-xl transition-all">
            <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-xl font-bold">Paiement Séquestre</h3>
            <p className="text-slate-500 leading-relaxed">L'argent est bloqué en sécurité. Le vendeur n'est payé que lorsque vous confirmez la réception via QR Code.</p>
          </div>
          <div className="space-y-4 p-8 rounded-3xl bg-white border border-slate-100 hover:shadow-xl transition-all">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
              <Truck size={28} />
            </div>
            <h3 className="text-xl font-bold">Livraison Locale Goma</h3>
            <p className="text-slate-500 leading-relaxed">Nos livreurs partenaires connaissent chaque quartier. Suivez votre colis en temps réel sur la carte.</p>
          </div>
        </div>
      </section>

      {/* Sellers Section */}
      <section id="vendeurs" className="py-20 px-6 bg-slate-900 text-white rounded-[4rem] mx-4 mb-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-black leading-tight">Devenez un Marchand <br />Certifié Goobol</h2>
            <p className="text-slate-400 text-lg">Ouvrez votre boutique, gérez votre stock et touchez des milliers de clients à Goma et au-delà. Profitez de nos outils marketing avancés.</p>
            <ul className="space-y-4">
              {['Tableau de bord intelligent', 'Paiements instantanés M-Pesa/Airtel', 'Publicité ciblée'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <div className="bg-green-500 rounded-full p-1"><ShieldCheck size={16} className="text-white" /></div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <button className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-all flex items-center gap-2">
              Ouvrir ma boutique <ArrowRight size={20} />
            </button>
          </div>
          <div className="relative h-[400px] flex items-center justify-center">
             <div className="grid grid-cols-2 gap-4 w-full opacity-30 hover:opacity-100 transition-opacity">
                {[1,2,3,4].map(i => (
                  <div key={i} className="aspect-video bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm"></div>
                ))}
             </div>
             <div className="absolute inset-0 flex items-center justify-center">
                <Globe size={200} className="text-blue-500/20 animate-spin-slow" />
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold">G</div>
              <span className="text-xl font-bold tracking-tighter">GOOBOL</span>
            </div>
            <p className="text-slate-500 max-w-sm">La première plateforme d'e-commerce hybride conçue pour la République Démocratique du Congo.</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Liens</h4>
            <div className="flex flex-col gap-2 text-slate-500">
              <a href="#">À propos</a>
              <a href="#">Conditions</a>
              <a href="#">Contact</a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold">Communauté</h4>
            <div className="flex flex-col gap-2 text-slate-500">
              <a href="#">Devenir Ambassadeur</a>
              <a href="#">Aide & Support</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-50 text-center text-slate-400 text-sm">
          © {new Date().getFullYear()} Goobol Enterprise. Tous droits réservés.
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}} />
    </div>
  );
};

export default LandingPage;