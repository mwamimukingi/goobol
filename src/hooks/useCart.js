import { useState, useCallback, useMemo } from 'react';

/**
 * Custom hook encapsulating cart state and actions.
 * Reusable across Home, homee, and any page that manages a shopping cart.
 *
 * @param {{ flashDuration?: number }} options
 * @returns cart state and action helpers
 */
export default function useCart({ flashDuration = 3000 } = {}) {
  const [cartItems, setCartItems] = useState([]);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), flashDuration);
  }, [flashDuration]);

  const updateCartQty = useCallback((id, newQty) => {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const cartTotalItems = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.qty, 0),
    [cartItems]
  );

  const cartTotalPrice = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.price * item.qty, 0),
    [cartItems]
  );

  return {
    cartItems,
    setCartItems,
    isAddedToCart,
    setIsAddedToCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    cartTotalItems,
    cartTotalPrice,
  };
}
