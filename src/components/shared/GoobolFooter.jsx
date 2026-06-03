import { Globe } from 'lucide-react';

/**
 * Shared site-wide footer used on the Home page (and anywhere else that
 * needs the full Goobol footer).
 *
 * @param {{ onNavigateHome?: () => void, currentLang?: string }} props
 */
export default function GoobolFooter({ onNavigateHome, currentLang = 'FR' }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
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
            <ul className="space-y-2 text-sm text-[#DDD]">
              <li className="hover:underline cursor-pointer">Carrières</li>
              <li className="hover:underline cursor-pointer">Blog</li>
              <li className="hover:underline cursor-pointer">À propos de Goobol</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-base mb-3">Gagnez de l&apos;argent avec nous</h3>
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
            <h3 className="font-bold text-base mb-3">Besoin d&apos;aide ?</h3>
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
          <div
            className="text-2xl font-bold tracking-tighter text-white flex items-baseline mr-8 cursor-pointer"
            onClick={onNavigateHome}
          >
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
          <a href="#" className="hover:underline">Déclaration de confidentialité</a>
          <a href="#" className="hover:underline">Aide</a>
        </div>
        <p className="text-xs text-[#999] mt-3">© 1996-2026, Goobol.com, Inc. ou ses filiales</p>
      </div>
    </footer>
  );
}
