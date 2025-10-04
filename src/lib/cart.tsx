"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Comic } from "./data/comics";

// Type for compatibility with existing cart structure
type CartCompatibleItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: any;
  images: string[];
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
};

export type CartItem = {
  id: string;
  productId: string; // Keeping this name for compatibility
  name: string;
  price: number; // in UGX
  image: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: CartCompatibleItem, qty?: number) => void;
  removeItem: (itemId: string) => void;
  updateQty: (itemId: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(items));
    } catch {}
  }, [items]);

  const api = useMemo<CartState>(() => {
    const addItem = (item: CartCompatibleItem, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === item.id);
        if (existing) {
          return prev.map((i) =>
            i.productId === item.id ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [
          ...prev,
          {
            id: crypto.randomUUID(),
            productId: item.id,
            name: item.name,
            price: item.price,
            image: item.images[0],
            qty,
          },
        ];
      });
    };

    const removeItem = (itemId: string) =>
      setItems((prev) => prev.filter((i) => i.productId !== itemId));

    const updateQty = (itemId: string, qty: number) =>
      setItems((prev) =>
        prev.map((i) => (i.productId === itemId ? { ...i, qty } : i))
      );

    const clear = () => setItems([]);

    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);

    return { items, addItem, removeItem, updateQty, clear, count, subtotal };
  }, [items]);

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}