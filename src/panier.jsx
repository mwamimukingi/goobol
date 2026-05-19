import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Trash2, 
  MessageCircle, 
  Star, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Send,
  CheckCircle2,
  CreditCard,
  Search,
  Menu,
  X,
  ArrowRight,
  Lock,
  Info,
  ShieldCheck,
  User,
  Clock,
  ChevronRight
} from 'lucide-react';

// Configuration initiale des produits avec détails complets
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Casque Audio Hi-Fi Pro",
    description: "Le summum de l'audio haute fidélité. Ce casque intègre des haut-parleurs de 40mm avec diaphragme en graphène pour une distorsion quasi nulle.",
    specs: ["40h Autonomie", "Bluetooth 5.2", "Hi-Res Audio", "ANC Hybride"],
    details: "Matériaux : Aluminium brossé et cuir de protéine. Poids : 250g. Charge rapide : 10 min pour 5h d'écoute.",
    price: 299,
    provider: "Acoustix Labs",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    rating: 4.9,
    stock: "En stock",
    quantity: 1
  },
  {
    id: 2,
    name: "Montre Connectée Elite v2",
    description: "La santé à votre poignet. Capteurs de pointe pour le suivi du sommeil, du stress et de l'oxygène sanguin.",
    specs: ["Étanchéité 5ATM", "Écran AMOLED 1.4\"", "Suivi ECG", "GPS intégré"],
    details: "Boîtier en Titane Grade 5. Verre Saphir. Bracelet en fluoroélastomère hypoallergénique.",
    price: 199,
    provider: "FitLife Gear",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    rating: 4.7,
    stock: "Stock limité",
    quantity: 1
  }
];

export default function App() {
  // --- ÉTATS ---
  const [cart, setCart] = useState(INITIAL_PRODUCTS);
  const [showCheckout, setShowCheckout] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);
  
  // Messagerie & Commentaires persistants
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem('nexus_comments');
    return saved ? JSON.parse(saved) : {};
  });
  
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('nexus_messages');
    return saved ? JSON.parse(saved) : {};
  });

  const [activeChat, setActiveChat] = useState(null); // id du produit concerné par le chat

  // --- PERSISTANCE ---
  useEffect(() => {
    localStorage.setItem('nexus_comments', JSON.stringify(comments));
  }, [comments]);

  useEffect(() => {
    localStorage.setItem('nexus_messages', JSON.stringify(messages));
  }, [messages]);

  // --- ACTIONS ---
  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const addComment = (productId, text) => {
    if (!text.trim()) return;
    const newComment = {
      id: Date.now(),
      user: "Client (Vous)",
      text,
      date: new Date().toLocaleDateString('fr-FR')
    };
    setComments(prev => ({
      ...prev,
      [productId]: [...(prev[productId] || []), newComment]
    }));
  };

  const sendMessage = (productId, text) => {
    if (!text.trim()) return;
    const newMessage = {
      id: Date.now(),
      sender: "user",
      text,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => {
      const updated = {
        ...prev,
        [productId]: [...(prev[productId] || []), newMessage]
      };
      
      // Simulation d'une réponse du prestataire (Temps réel factice)
      setTimeout(() => {
        const reply = {
          id: Date.now() + 1,
          sender: "provider",
          text: `Merci pour votre message concernant notre produit. Un agent de ${INITIAL_PRODUCTS.find(p => p.id === productId).provider} vous répondra sous peu.`,
          time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(old => ({
          ...old,
          [productId]: [...(old[productId] || []), reply]
        }));
      }, 1500);

      return updated;
    });
  };

  const totals = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 15;
    return { subtotal, shipping, total: subtotal + shipping };
  }, [cart]);

  if (isOrdered) return <SuccessView onReset={() => { setIsOrdered(false); setCart(INITIAL_PRODUCTS); }} />;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      {/* Import de la font Jakarta */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {/* MODALE PAIEMENT */}
      {showCheckout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowCheckout(false)} />
          <div className="relative w-full max-w-2xl animate-in slide-in-from-bottom-4 duration-300">
            <CheckoutForm totals={totals} onCancel={() => setShowCheckout(false)} onSubmit={() => setIsOrdered(true)} />
          </div>
        </div>
      )}

      {/* INTERFACE DE CHAT (LATERALE) */}
      {activeChat && (
        <div className="fixed right-0 top-0 bottom-0 w-full sm:w-[400px] bg-white shadow-2xl z-[110] flex flex-col border-l border-slate-100 animate-in slide-in-from-right duration-300">
          <ChatWindow 
            product={INITIAL_PRODUCTS.find(p => p.id === activeChat)}
            history={messages[activeChat] || []}
            onClose={() => setActiveChat(null)}
            onSendMessage={(text) => sendMessage(activeChat, text)}
          />
        </div>
      )}

      {/* HEADER */}
      <header className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-100 h-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform shadow-lg shadow-indigo-200">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter">NEXUS</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-8 text-sm font-bold text-slate-500">
              <a href="#" className="hover:text-indigo-600 transition">Catalogue</a>
              <a href="#" className="hover:text-indigo-600 transition">Promotions</a>
            </div>
            <div className="relative">
              <div className="p-3 bg-slate-100 rounded-2xl text-slate-600 cursor-pointer">
                <ShoppingBag className="w-5 h-5" />
                {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{cart.length}</span>}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Finalisez votre sélection</h1>
            <p className="text-slate-500 font-medium italic">Besoin de conseils ? Discutez directement avec nos vendeurs certifiés.</p>
          </div>
        </div>

        {cart.length === 0 ? (
          <EmptyCart onReset={() => setCart(INITIAL_PRODUCTS)} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* ARTICLES */}
            <div className="lg:col-span-2 space-y-12">
              {cart.map((item) => (
                <ProductCard 
                  key={item.id} 
                  item={item} 
                  comments={comments[item.id] || []}
                  onAddComment={(text) => addComment(item.id, text)}
                  onOpenChat={() => setActiveChat(item.id)}
                  onRemove={() => removeItem(item.id)}
                  onUpdateQty={(d) => updateQuantity(item.id, d)}
                />
              ))}
            </div>

            {/* RÉCAPITULATIF */}
            <div className="lg:sticky lg:top-32 h-fit">
              <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600" />
                <h2 className="text-xl font-extrabold mb-8">Détails du paiement</h2>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-slate-400 font-bold text-sm uppercase tracking-wider">
                    <span>Sous-total</span>
                    <span className="text-slate-900">{totals.subtotal.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-slate-400 font-bold text-sm uppercase tracking-wider">
                    <span>Livraison Express</span>
                    <span className={totals.shipping === 0 ? "text-green-600" : "text-slate-900"}>
                      {totals.shipping === 0 ? "Offerte" : `${totals.shipping.toFixed(2)} €`}
                    </span>
                  </div>
                  <div className="h-px bg-slate-100 my-6" />
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-3xl font-black text-indigo-600">{totals.total.toFixed(2)} €</span>
                  </div>
                </div>

                <button 
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100 active:scale-95 flex items-center justify-center gap-3 group"
                >
                  Procéder au paiement
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// COMPOSANT CARTE PRODUIT (DÉTAILS + COMMENTAIRES)
function ProductCard({ item, comments, onAddComment, onOpenChat, onRemove, onUpdateQty }) {
  const [commentInput, setCommentInput] = useState("");

  return (
    <div className="bg-white rounded-[3rem] shadow-sm border border-slate-50 overflow-hidden hover:shadow-xl hover:shadow-indigo-500/5 transition-all">
      <div className="p-8">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Image & Provider */}
          <div className="md:w-64 space-y-6">
            <div className="aspect-square rounded-[2rem] overflow-hidden bg-slate-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
              <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-2">Vendu par</span>
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm">{item.provider}</span>
                <button 
                  onClick={onOpenChat}
                  className="p-2 bg-white text-indigo-600 rounded-xl shadow-sm hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-xs font-black">Discuter</span>
                </button>
              </div>
            </div>
          </div>

          {/* Info & Specs */}
          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight mb-2">{item.name}</h3>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-black">{item.rating}</span>
                  </div>
                  <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-lg uppercase">{item.stock}</span>
                </div>
              </div>
              <button onClick={onRemove} className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-6">{item.description}</p>
            
            <div className="mb-6 p-4 bg-indigo-50/30 rounded-2xl border border-indigo-100/50">
              <h4 className="text-[10px] font-black uppercase text-indigo-400 mb-2">Fiche technique</h4>
              <p className="text-xs text-slate-600 italic mb-4">{item.details}</p>
              <div className="flex flex-wrap gap-2">
                {item.specs.map((s, i) => (
                  <span key={i} className="text-[10px] font-bold bg-white text-slate-500 px-3 py-1.5 rounded-lg border border-slate-100">{s}</span>
                ))}
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-50">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prix unitaire</span>
                <span className="text-3xl font-black text-slate-900">{item.price} <span className="text-lg font-normal text-slate-400">€</span></span>
              </div>
              
              <div className="flex items-center bg-slate-50 rounded-2xl p-1.5 border border-slate-100">
                <button onClick={() => onUpdateQty(-1)} className="p-3 bg-white rounded-xl shadow-sm hover:text-indigo-600 transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 font-black text-lg">{item.quantity}</span>
                <button onClick={() => onUpdateQty(1)} className="p-3 bg-white rounded-xl shadow-sm hover:text-indigo-600 transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zone Commentaires */}
      <div className="bg-slate-50/50 border-t border-slate-100 p-8">
        <h4 className="text-sm font-black mb-6 flex items-center gap-2">
          <MessageCircle className="w-4 h-4" />
          Commentaires ({comments.length})
        </h4>
        
        <div className="space-y-4 mb-8">
          {comments.map(c => (
            <div key={c.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
              <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold">{c.user}</span>
                  <span className="text-[10px] text-slate-400">{c.date}</span>
                </div>
                <p className="text-sm text-slate-600">{c.text}</p>
              </div>
            </div>
          ))}
          {comments.length === 0 && <p className="text-xs text-slate-400 italic text-center py-4">Aucun commentaire pour le moment. Soyez le premier !</p>}
        </div>

        <div className="flex gap-2">
          <input 
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (onAddComment(commentInput), setCommentInput(""))}
            type="text" 
            placeholder="Écrivez votre avis..." 
            className="flex-1 bg-white border-slate-100 rounded-xl px-4 text-sm focus:ring-2 focus:ring-indigo-500"
          />
          <button 
            onClick={() => { onAddComment(commentInput); setCommentInput(""); }}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// COMPOSANT FENÊTRE DE CHAT
function ChatWindow({ product, history, onClose, onSendMessage }) {
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <>
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl overflow-hidden">
            <img src={product.image} className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-sm font-black truncate max-w-[180px]">{product.provider}</h4>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] opacity-70">En ligne</span>
            </div>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl"><X className="w-5 h-5" /></button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
        <div className="bg-indigo-100 p-4 rounded-2xl text-[11px] text-indigo-700 font-bold text-center">
          Discussion à propos de : <br/> {product.name}
        </div>
        
        {history.map(m => (
          <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm shadow-sm ${
              m.sender === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none'
            }`}>
              <p>{m.text}</p>
              <span className={`text-[9px] block mt-1 opacity-60 ${m.sender === 'user' ? 'text-right' : 'text-left'}`}>
                {m.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <div className="flex gap-2">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (onSendMessage(input), setInput(""))}
            type="text" 
            placeholder="Tapez un message..." 
            className="flex-1 bg-slate-100 border-none rounded-xl px-4 focus:ring-2 focus:ring-indigo-600 text-sm"
          />
          <button 
            onClick={() => { onSendMessage(input); setInput(""); }}
            className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-lg"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}

// COMPOSANT FORMULAIRE PAIEMENT
function CheckoutForm({ totals, onCancel, onSubmit }) {
  return (
    <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
      <div className="md:w-1/2 bg-slate-50 p-10 hidden md:flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <Lock className="w-5 h-5 text-indigo-600" />
          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Sécurité bancaire assurée</span>
        </div>
        <h2 className="text-3xl font-extrabold mb-6 tracking-tight">Vérifiez les détails</h2>
        <div className="space-y-4 flex-1">
          <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <span className="text-xs font-bold text-slate-400 block mb-1">Montant à régler</span>
            <span className="text-4xl font-black text-indigo-600">{totals.total.toFixed(2)} €</span>
          </div>
          <div className="flex items-start gap-4 p-4 text-xs text-slate-400">
            <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
            <p>Cryptage SSL 256-bits activé. Vos informations ne sont jamais stockées sur nos serveurs.</p>
          </div>
        </div>
      </div>
      
      <div className="md:w-1/2 p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-xl font-extrabold">Coordonnées</h3>
          <button onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-full transition"><X /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
          <div className="space-y-4">
            <input required type="text" placeholder="Prénom et Nom" className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-indigo-600" />
            <textarea required rows="2" placeholder="Adresse complète" className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-indigo-600" />
          </div>
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <div className="relative">
              <input required type="text" placeholder="Numéro de carte" className="w-full bg-slate-50 border-none rounded-2xl p-4 pr-12 font-mono" />
              <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input required type="text" placeholder="MM/YY" className="bg-slate-50 border-none rounded-2xl p-4 font-mono text-center" />
              <input required type="text" placeholder="CVC" className="bg-slate-50 border-none rounded-2xl p-4 font-mono text-center" />
            </div>
          </div>
          <button className="w-full bg-indigo-600 text-white py-6 rounded-2xl font-black text-xl hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all mt-4">
            Confirmer le paiement
          </button>
        </form>
      </div>
    </div>
  );
}

// AUTRES VUES
function EmptyCart({ onReset }) {
  return (
    <div className="bg-white p-24 rounded-[3rem] text-center border border-slate-100 shadow-sm">
      <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8 rotate-12">
        <ShoppingBag className="w-12 h-12 text-indigo-400" />
      </div>
      <h2 className="text-3xl font-black mb-4 tracking-tight">Votre panier est vide</h2>
      <button onClick={onReset} className="px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-indigo-600 shadow-xl transition-all">Découvrir les produits</button>
    </div>
  );
}

function SuccessView({ onReset }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-6 font-sans">
      <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl text-center max-w-lg w-full border border-slate-50 animate-in zoom-in duration-500">
        <div className="w-28 h-28 bg-green-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-14 h-14 text-green-500" />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Commande Confirmée</h2>
        <p className="text-slate-500 text-lg mb-12 font-medium">Nous préparons déjà vos articles. Un email récapitulatif vous a été envoyé.</p>
        <button onClick={onReset} className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-indigo-600 transition-all">Terminer</button>
      </div>
    </div>
  );
}