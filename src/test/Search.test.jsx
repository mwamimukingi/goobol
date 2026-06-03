import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import SearchResults from '../pages/Search.jsx';

const mockProducts = [
  { id: 1, title: 'Panneau Solaire 400W', price: 300, rating: 4.5, reviews: 120, image: 'https://example.com/1.jpg', plan_vendeur: 'pro' },
  { id: 2, title: 'Batterie 100Ah', price: 450, rating: 3.8, reviews: 80, image: 'https://example.com/2.jpg', plan_vendeur: 'standard' },
  { id: 3, title: 'Onduleur 3000W', price: 800, rating: 4.9, reviews: 200, image: 'https://example.com/3.jpg', badge: 'Boutique Pro Certifiée' },
  { id: 4, title: 'Câble MC4 10m', price: 25, rating: 4.0, reviews: 50, image: 'https://example.com/4.jpg', plan_vendeur: 'standard' },
  { id: 5, title: 'Régulateur MPPT', price: 1500, rating: 4.7, reviews: 30, image: 'https://example.com/5.jpg', plan_vendeur: 'pro' },
];

function renderSearch(props = {}) {
  const defaultProps = {
    filteredProducts: mockProducts,
    selectedCategory: 'Toutes',
    searchQuery: '',
    navigateTo: vi.fn(),
    addToCart: vi.fn(),
  };
  return render(
    <MemoryRouter>
      <SearchResults {...defaultProps} {...props} />
    </MemoryRouter>
  );
}

describe('SearchResults', () => {
  it('renders all products by default', () => {
    renderSearch();
    expect(screen.getByText('Panneau Solaire 400W')).toBeInTheDocument();
    expect(screen.getByText('Batterie 100Ah')).toBeInTheDocument();
    expect(screen.getByText('Onduleur 3000W')).toBeInTheDocument();
    expect(screen.getByText('Câble MC4 10m')).toBeInTheDocument();
    expect(screen.getByText('Régulateur MPPT')).toBeInTheDocument();
  });

  it('displays the category and search query in the header', () => {
    renderSearch({ selectedCategory: 'Énergie', searchQuery: 'solaire' });
    expect(screen.getByText('Énergie')).toBeInTheDocument();
    expect(screen.getAllByText(/solaire/i).length).toBeGreaterThan(0);
  });

  it('filters products by max price slider', () => {
    renderSearch();
    // Default max is 2000, all should appear. Change slider to 100
    const slider = screen.getByRole('slider');
    fireEvent.change(slider, { target: { value: '100' } });
    // Only Câble MC4 10m (price 25) should remain
    expect(screen.getByText('Câble MC4 10m')).toBeInTheDocument();
    expect(screen.queryByText('Panneau Solaire 400W')).not.toBeInTheDocument();
    expect(screen.queryByText('Régulateur MPPT')).not.toBeInTheDocument();
  });

  it('filters by pro sellers when checkbox is clicked', () => {
    renderSearch();
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    // Only pro sellers: Panneau Solaire 400W (pro), Onduleur 3000W (badge), Régulateur MPPT (pro)
    expect(screen.getByText('Panneau Solaire 400W')).toBeInTheDocument();
    expect(screen.getByText('Onduleur 3000W')).toBeInTheDocument();
    expect(screen.getByText('Régulateur MPPT')).toBeInTheDocument();
    expect(screen.queryByText('Batterie 100Ah')).not.toBeInTheDocument();
    expect(screen.queryByText('Câble MC4 10m')).not.toBeInTheDocument();
  });

  it('shows result count', () => {
    renderSearch();
    expect(screen.getByText(/5 résultats/i)).toBeInTheDocument();
  });

  it('calls addToCart when add to cart button is clicked', () => {
    const addToCart = vi.fn();
    renderSearch({ addToCart });
    const buttons = screen.getAllByText('Ajouter au panier');
    fireEvent.click(buttons[0]);
    expect(addToCart).toHaveBeenCalled();
  });
});
