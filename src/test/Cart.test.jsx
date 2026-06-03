import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Cart from '../pages/Cart.jsx';

const mockCartItems = [
  { id: 1, title: 'Panneau Solaire 400W', price: 299.99, qty: 2, image: 'https://example.com/solar.jpg' },
  { id: 2, title: 'Batterie Lithium 100Ah', price: 450.00, qty: 1, image: 'https://example.com/battery.jpg' },
];

describe('Cart', () => {
  it('shows empty cart message when no items', () => {
    render(
      <Cart
        cartItems={[]}
        cartTotalItems={0}
        cartTotalPrice={0}
        updateCartQty={vi.fn()}
        removeFromCart={vi.fn()}
        navigateTo={vi.fn()}
      />
    );
    expect(screen.getByText('Votre panier Goobol est vide.')).toBeInTheDocument();
  });

  it('renders cart items when present', () => {
    render(
      <Cart
        cartItems={mockCartItems}
        cartTotalItems={3}
        cartTotalPrice={1049.98}
        updateCartQty={vi.fn()}
        removeFromCart={vi.fn()}
        navigateTo={vi.fn()}
      />
    );
    expect(screen.getByText('Panneau Solaire 400W')).toBeInTheDocument();
    expect(screen.getByText('Batterie Lithium 100Ah')).toBeInTheDocument();
  });

  it('calls navigateTo when continue shopping button is clicked on empty cart', () => {
    const navigateTo = vi.fn();
    render(
      <Cart
        cartItems={[]}
        cartTotalItems={0}
        cartTotalPrice={0}
        updateCartQty={vi.fn()}
        removeFromCart={vi.fn()}
        navigateTo={navigateTo}
      />
    );
    fireEvent.click(screen.getByText('Continuer mes achats'));
    expect(navigateTo).toHaveBeenCalledWith('home');
  });

  it('formats cart total price correctly with dollars and cents', () => {
    render(
      <Cart
        cartItems={mockCartItems}
        cartTotalItems={3}
        cartTotalPrice={1049.98}
        updateCartQty={vi.fn()}
        removeFromCart={vi.fn()}
        navigateTo={vi.fn()}
      />
    );
    // The total price 1049.98 should split into dollars "1049" and cents "98"
    expect(screen.getByText('1049')).toBeInTheDocument();
  });

  it('displays per-item total price (price * qty)', () => {
    render(
      <Cart
        cartItems={mockCartItems}
        cartTotalItems={3}
        cartTotalPrice={1049.98}
        updateCartQty={vi.fn()}
        removeFromCart={vi.fn()}
        navigateTo={vi.fn()}
      />
    );
    // Item 1: 299.99 * 2 = 599.98 -> "599"
    expect(screen.getByText('599')).toBeInTheDocument();
    // Item 2: 450.00 * 1 = 450.00 -> "450"
    expect(screen.getByText('450')).toBeInTheDocument();
  });

  it('displays unit price for each item', () => {
    render(
      <Cart
        cartItems={mockCartItems}
        cartTotalItems={3}
        cartTotalPrice={1049.98}
        updateCartQty={vi.fn()}
        removeFromCart={vi.fn()}
        navigateTo={vi.fn()}
      />
    );
    expect(screen.getByText('$299.99 / unité')).toBeInTheDocument();
    expect(screen.getByText('$450.00 / unité')).toBeInTheDocument();
  });
});
