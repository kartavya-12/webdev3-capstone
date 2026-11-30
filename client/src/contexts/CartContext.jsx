import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [cartLoading, setCartLoading] = useState(false);
  const shakeRef = useRef(false);
  const [isShaking, setIsShaking] = useState(false);

  const totalItems = cart.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;
  const totalPrice = cart.items?.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0) || 0;

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [] });
      return;
    }
    try {
      setCartLoading(true);
      const data = await api('/cart');
      setCart(data.cart);
    } catch (err) {
      console.error('Cart fetch error:', err);
    } finally {
      setCartLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 600);
  };

  const addToCart = async (productId, quantity = 1) => {
    const data = await api('/cart', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
    setCart(data.cart);
    triggerShake();
    return data;
  };

  const updateCartItem = async (productId, quantity) => {
    const data = await api(`/cart/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity })
    });
    setCart(data.cart);
    return data;
  };

  const removeFromCart = async (productId) => {
    const data = await api(`/cart/${productId}`, { method: 'DELETE' });
    setCart(data.cart);
    return data;
  };

  const clearCart = async () => {
    await api('/cart', { method: 'DELETE' });
    setCart({ items: [] });
  };

  return (
    <CartContext.Provider value={{
      cart, cartLoading, totalItems, totalPrice, isShaking,
      fetchCart, addToCart, updateCartItem, removeFromCart, clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
