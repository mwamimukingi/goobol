import React from 'react';
import { Routes, Route } from 'react-router-dom';

// --- IMPORTS DES PAGES ET COMPOSANTS ---
import Home from './Home.jsx';
import DashboardVendeur from './components/DashboardVendeur.jsx';

// Vues principales du dossier /pages (Corrigé avec "./")
import Cart from './pages/Cart.jsx';
import SearchResults from './pages/Search.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import LoginPageNouvelle from './pages/LoginPage.jsx';
import Services from './pages/Services.jsx';

// Anciens composants ou composants spécifiques dans /components et /assets
import LoginAncien from './components/login.jsx'; 
import NosServices from './assets/page_recherche/NosServices.jsx';
import LoginRegistre from './assets/page_recherche/LoginRegistre.jsx';
import Login2 from './assets/page_recherche/Login2.jsx';
import IndexProduit from './assets/produit/detailProduit/Index.jsx';
import PageDaide from './assets/page_recherche/PageDaide.jsx';
import Panier from './assets/produit/detailProduit/Panier.jsx';

function App() {
  return (
    <Routes>
      {/* Route Principale (Accueil) */}
      <Route path="/" element={<Home />} />
      
      {/* Authentification & Comptes */}
      <Route path="/login" element={<LoginPageNouvelle />} /> 
      <Route path="/login_ancien" element={<LoginAncien />} />
      <Route path="/login2" element={<Login2 />} />
      <Route path="/login_registre" element={<LoginRegistre />} />
      
      {/* Panier et Processus d'achat */}
      <Route path="/panier" element={<Panier />} />
      <Route path="/cart" element={<Cart />} />
      
      
      {/* Recherche et Détails Produits */}
      <Route path="/search" element={<SearchResults />} />
      <Route path="/produit" element={<IndexProduit />} /> 
      <Route path="/product/:id" element={<ProductDetail />} />
      
      {/* Espace Vendeur & Support */}
      <Route path="/dashboard" element={<DashboardVendeur />} />
      <Route path="/services" element={<Services />} />
      <Route path="/PageDaide" element={<PageDaide />} />

      {/* Route 404 optionnelle */}
      {/* <Route path="*" element={<PageIntrouvable />} /> */}
    </Routes>
  );
}

export default App;