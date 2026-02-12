import React, { createContext, useContext, useState } from 'react';
import type { Product, CartItem } from '../types';
import { addToCart, removeFromCart } from '../api';

type View = 'home' | 'cart';

type ToastVariant = 'success' | 'warning' | 'danger';

interface ToastState {
  show: boolean;
  message: string;
  variant: ToastVariant;
}

interface CartContextValue {
  products: Product[];
  cart: CartItem[];
  activeView: View;
  setActiveView: (view: View) => void;
  setProducts: (products: Product[]) => void;
  setCart: (items: CartItem[]) => void;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  toast: ToastState;
  hideToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeView, setActiveView] = useState<View>('home');
  const [toast, setToast] = useState<ToastState>({
    show: false,
    message: '',
    variant: 'success'
  });

  const showToast = (message: string, variant: ToastVariant) => {
    setToast({ show: true, message, variant });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  const addItem = async (productId: string) => {
    try {
      const items = await addToCart(productId);
      setCart(items);
      showToast('Item added to cart', 'success');
    } catch (err) {
      const msg = (err as Error).message;
      if (msg.toLowerCase().includes('limit')) {
        showToast(msg, 'warning');
      } else {
        showToast('Failed to add item', 'danger');
      }
    }
  };

  const removeItem = async (productId: string) => {
    try {
      const items = await removeFromCart(productId);
      setCart(items);
      showToast('Item removed from cart', 'success');
    } catch {
      showToast('Failed to remove item', 'danger');
    }
  };

  const value: CartContextValue = {
    products,
    cart,
    activeView,
    setActiveView,
    setProducts,
    setCart,
    addItem,
    removeItem,
    toast,
    hideToast
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
};

