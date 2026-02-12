import type { Product, CartItem } from './types';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/api/products`);
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
}

export async function fetchCart(): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/api/cart`);
  if (!res.ok) {
    throw new Error('Failed to fetch cart');
  }
  return res.json();
}

export async function addToCart(productId: string): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/api/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId })
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || 'Failed to add to cart');
  }
  return res.json();
}

export async function removeFromCart(productId: string): Promise<CartItem[]> {
  const res = await fetch(`${API_BASE}/api/cart/${productId}`, {
    method: 'DELETE'
  });
  if (!res.ok) {
    throw new Error('Failed to remove from cart');
  }
  return res.json();
}

