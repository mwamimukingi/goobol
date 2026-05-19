import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Lock, MapPin, Smartphone, CreditCard, 
  ShieldCheck, ChevronDown, CheckCircle2, 
  AlertCircle, HelpCircle, ArrowLeft
} from 'lucide-react';

export default function Checkout() {
  // États de progression des étapes
  const [step, setStep] = useState(1); // 1: Adresse, 2: Paiement, 3: Confirmation
  
  // États du formulaire
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '', phone: '', quartier: 'Les Volcans', avenue: '', references: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [phoneNumberMobileMoney, setPhoneNumberMobileMoney] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Données financières statiques synchronisées depuis le panier
  const subtotal = 2700; 
  const deliveryFee = 0; // Gratuit car > 1000$
  const totalGeneral = subtotal + deliveryFee;

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (shippingAddress.fullName && shippingAddress.phone && shippingAddress.avenue) {
      setStep(2);
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulation de l'appel API vers la passerelle de paiement (ex: FlexPay, Maxicash ou API directe)
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3); // Passage à l'écran de succès
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111] antialiased">
      
      {/* HEADER SÉCURISÉ DE LA CAISSE (STYLE AMAZON MINIMALISTE) */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50">
        <Link to="/" className="flex items-baseline">
          <span className="text-2xl font-black text-[#131921] tracking-tighter">goobol</span>
          <span className="text-xs font-bold text-orange-500 ml-0.5">.com</span>
        </Link>
        <h1 className="text-sm md:text-base font-bold text-gray-700 flex items-center gap-2">
          Passage de la commande sécurisé <Lock size={16} className="text-emerald-600" />
        </h1>
        <Link to="/panier" className="text-xs font-bold text-[#0066c0] hover:underline flex items-center gap-1">
          <ArrowLeft size={14}/> Retour au panier
        </Link>
      </header>

      {/* ZONE CENTRALE */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {step < 3 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* ================= COLONNE DE GAUCHE : PROCESSUS FORMULAIRES (8 COLONNES) ================= */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* ÉTAPE 1 : ADRESSE DE LIVRAISON */}
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h2 className="text-sm font-black uppercase tracking-wide text-gray-800 flex items-center gap-2">
                    <span className="w-5 h-5 bg-[#131921] text-white rounded-full flex items-center justify-center text-[10px]">1</span>
                    Adresse de livraison physique
                  </h2>
                  {step === 2 && (
                    <button onClick={() => setStep(1)} className="text-xs font-bold text-[#0066c0] hover:underline">Modifier</button>
                  )}
                </div>

                {step === 1 ? (
                  <form onSubmit={handleAddressSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium">
                    <div className="sm:col-span-2">
                      <label className="block text-gray-600 mb-1">Nom complet du destinataire *</label>
                      <input required type="text" value={shippingAddress.fullName} onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-orange-500" placeholder="Ex: Jean-Luc Kabamba"/>
                    </div>
                    <div>
                      <label className="block text-gray-600 mb-1">Numéro de téléphone joignable *</label>
                      <input required type="tel" value={shippingAddress.phone} onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-orange-500 font-mono" placeholder="Ex: +243 971 000 000"/>
                    </div>
                    <div>
                      <label className="block text-gray-600 mb-1">Quartier (Goma) *</label>
                      <select value={shippingAddress.quartier} onChange={(e) => setShippingAddress({...shippingAddress, quartier: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none bg-white">
                        <option value="Les Volcans">Les Volcans</option>
                        <option value="Himbi">Himbi</option>
                        <option value="Kyeshero">Kyeshero</option>
                        <option value="Katindo">Katindo</option>
                        <option value="Ndosho">Ndosho</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-gray-600 mb-1">Avenue et Numéro de concession *</label>
                      <input required type="text" value={shippingAddress.avenue} onChange={(e) => setShippingAddress({...shippingAddress, avenue: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-orange-500" placeholder="Ex: Avenue de la Paix, N° 14"/>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-gray-600 mb-1">Points de repère ou indications complémentaires</label>
                      <textarea rows="2" value={shippingAddress.references} onChange={(e) => setShippingAddress({...shippingAddress, references: e.target.value})} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-orange-500" placeholder="Ex: En face de l'église ou à côté de l'alimentation..."></textarea>
                    </div>
                    <div className="sm:col-span-2 pt-2">
                      <button type="submit" className="bg-orange-400 hover:bg-orange-500 text-[#131921] font-bold px-6 py-2 rounded-lg shadow-sm transition-colors">
                        Enregistrer cette adresse
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-xs text-gray-600 font-medium space-y-0.5 pl-7">
                    <p className="font-bold text-gray-900 text-sm">{shippingAddress.fullName}</p>
                    <p>{shippingAddress.avenue}, Quartier {shippingAddress.quartier}</p>
                    <p>Goma, Nord-Kivu, RDC</p>
                    <p className="font-mono text-gray-500 pt-1">Tél: {shippingAddress.phone}</p>
                  </div>
                )}
              </div>

              {/* ÉTAPE 2 : MODE DE PAIEMENT */}
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <h2 className="text-sm font-black uppercase tracking-wide text-gray-800 flex items-center gap-2 border-b pb-3">
                  <span className="w-5 h-5 bg-[#131921] text-white rounded-full flex items-center justify-center text-[10px]">2</span>
                  Mode de règlement sécurisé
                </h2>

                {step === 2 && (
                  <form onSubmit={handlePaymentSubmit} className="space-y-6 text-xs font-medium">
                    
                    {/* Grille des opérateurs de paiement */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* M-Pesa */}
                      <label className={`border rounded-xl p-4 flex flex-col justify-between h-24 cursor-pointer transition-all ${paymentMethod === 'mpesa' ? 'border-orange-500 bg-orange-50/30 ring-1 ring-orange-500' : 'border-gray-200 hover:border-gray-300'}`}>
                        <div className="flex justify-between items-center w-full">
                          <input type="radio" name="pay_method" checked={paymentMethod === 'mpesa'} onChange={() => setPaymentMethod('mpesa')} className="accent-orange-500"/>
                          <span className="text-[10px] bg-red-600 text-white font-black px-1.5 py-0.5 rounded">M-PESA</span>
                        </div>
                        <span className="text-[11px] font-bold text-gray-700">Vodacom Mobile Money</span>
                      </label>

                      {/* Airtel Money */}
                      <label className={`border rounded-xl p-4 flex flex-col justify-between h-24 cursor-pointer transition-all ${paymentMethod === 'airtel' ? 'border-orange-500 bg-orange-50/30 ring-1 ring-orange-500' : 'border-gray-200 hover:border-gray-300'}`}>
                        <div className="flex justify-between items-center w-full">
                          <input type="radio" name="pay_method" checked={paymentMethod === 'airtel'} onChange={() => setPaymentMethod('airtel')} className="accent-orange-500"/>
                          <span className="text-[10px] bg-rose-600 text-white font-black px-1.5 py-0.5 rounded">AIRTEL</span>
                        </div>
                        <span className="text-[11px] font-bold text-gray-700">Airtel Money Express</span>
                      </label>

                      {/* Carte Bancaire */}
                      <label className={`border rounded-xl p-4 flex flex-col justify-between h-24 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-orange-500 bg-orange-50/30 ring-1 ring-orange-500' : 'border-gray-200 hover:border-gray-300'}`}>
                        <div className="flex justify-between items-center w-full">
                          <input type="radio" name="pay_method" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-orange-500"/>
                          <CreditCard size={18} className="text-slate-600" />
                        </div>
                        <span className="text-[11px] font-bold text-gray-700">Carte Visa / Mastercard</span>
                      </label>
                    </div>

                    {/* Bloc conditionnel selon le choix de l'opérateur */}
                    {paymentMethod !== 'card' ? (
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 max-w-md animate-in fade-in duration-150">
                        <div className="flex items-start gap-2 text-slate-700">
                          <Smartphone size={16} className="mt-0.5 text-slate-500 shrink-0" />
                          <p className="leading-normal">Une demande de débit sécurisée (**STK Push**) sera directement envoyée sur le téléphone indiqué ci-dessous.</p>
                        </div>
                        <div>
                          <label className="block text-gray-600 mb-1">Numéro de compte Mobile Money *</label>
                          <input required type="tel" value={phoneNumberMobileMoney} onChange={(e) => setPhoneNumberMobileMoney(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-orange-500 font-mono" placeholder="Ex: 097123456"/>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center py-6 text-gray-500">
                        <AlertCircle size={20} className="mx-auto mb-2 text-gray-400" />
                        L'intégration du module bancaire Stripe / Rawbank Card nécessite une configuration SSL active.
                      </div>
                    )}

                    {/* Bouton de soumission finale */}
                    <div className="border-t pt-4">
                      <button 
                        type="submit" 
                        disabled={isProcessing || (paymentMethod === 'card')}
                        className="bg-orange-400 hover:bg-orange-500 text-[#131921] font-black text-sm px-8 py-3 rounded-lg shadow-md transition-colors flex items-center justify-center gap-2 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                      >
                        {isProcessing ? (
                          <>
                            <div className="w-4 h-4 border-2 border-[#131921] border-t-transparent rounded-full animate-spin"></div>
                            Attente de validation sur votre téléphone...
                          </>
                        ) : (
                          `Payer ${totalGeneral},00 $ Secure`
                        )}
                      </button>
                    </div>

                  </form>
                )}

                {step === 1 && (
                  <p className="text-[11px] text-gray-400 pl-7 font-medium">Veuillez d'abord valider votre adresse physique pour débloquer les modules de transaction.</p>
                )}
              </div>

            </div>

            {/* ================= COLONNE DE DROITE : RÉCAPITULATIF PERSISTANT (4 COLONNES) ================= */}
            <aside className="lg:col-span-4 bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500 border-b pb-2">Résumé comptable</h3>
              
              <div className="space-y-2 text-xs font-medium text-gray-600 font-mono">
                <div className="flex justify-between">
                  <span className="font-sans">Articles commandés :</span>
                  <span className="text-gray-900 font-bold">{subtotal},00 $</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-sans">Logistique & Manutention :</span>
                  <span className="text-emerald-700 font-bold">{deliveryFee === 0 ? "Gratuit" : `${deliveryFee},00 $`}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-dashed flex justify-between items-baseline">
                <span className="text-xs font-bold text-gray-900">Montant net :</span>
                <span className="text-xl font-black text-gray-900 font-mono">{totalGeneral},00 $</span>
              </div>

              <div className="bg-amber-50 rounded-lg p-3 border border-amber-200 text-[10px] text-amber-900 font-medium leading-normal flex gap-2">
                <HelpCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>En validant, vous acceptez le contrôle de conformité obligatoire de **Goobol** assurant le séquestre des fonds jusqu'à réception de la marchandise à Goma.</div>
              </div>
            </aside>

          </div>
        ) : (
          
          // ================= ÉCRAN ÉTAPE 3 : CONFIRMATION ET SUCCÈS TRANSACTIONNEL =================
          <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-lg space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto border border-emerald-100 shadow-sm">
              <CheckCircle2 size={36} />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-black text-gray-900">Commande enregistrée avec succès !</h2>
              <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                Le paiement via <span className="font-bold text-gray-800 uppercase">{paymentMethod}</span> a été reçu. Une requête de livraison a été notifiée à la boutique partenaire.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 border text-left text-xs font-medium font-mono text-gray-600 space-y-1.5">
              <div><span className="font-sans text-gray-400">ID Facture :</span> #GB-2026-{Math.floor(10000 + Math.random() * 90000)}</div>
              <div><span className="font-sans text-gray-400">Destination :</span> {shippingAddress.avenue}, Goma</div>
              <div><span className="font-sans text-gray-400">Statut logistique :</span> En attente de transit</div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-2 justify-center">
              <Link to="/" className="bg-[#131921] hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-lg transition-colors shadow-sm">
                Retour à l'accueil
              </Link>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}