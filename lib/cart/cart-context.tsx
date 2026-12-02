"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getMockProductSync } from "@/lib/commerce/mock";
import type { Product, Variant } from "@/lib/commerce/types";

type StoredLine = { variantId: string; handle: string; quantity: number };
export type CartLine = StoredLine & { product: Product; variant: Variant; lineTotal: number };

type CartState = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (handle: string, variantId: string, quantity?: number) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  remove: (variantId: string) => void;
};

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "mova-cart-v1";

function hydrate(stored: StoredLine[]): CartLine[] {
  return stored.flatMap((l) => {
    const product = getMockProductSync(l.handle);
    const variant = product?.variants.find((v) => v.id === l.variantId);
    if (!product || !variant) return [];
    return [{ ...l, product, variant, lineTotal: variant.price.amount * l.quantity }];
  });
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [stored, setStored] = useState<StoredLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setStored(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {}
  }, [stored, loaded]);

  const add = useCallback((handle: string, variantId: string, quantity = 1) => {
    setStored((prev) => {
      const hit = prev.find((l) => l.variantId === variantId);
      if (hit) return prev.map((l) => (l.variantId === variantId ? { ...l, quantity: l.quantity + quantity } : l));
      return [...prev, { handle, variantId, quantity }];
    });
    setOpen(true);
  }, []);

  const setQuantity = useCallback((variantId: string, quantity: number) => {
    setStored((prev) =>
      quantity <= 0 ? prev.filter((l) => l.variantId !== variantId) : prev.map((l) => (l.variantId === variantId ? { ...l, quantity } : l)),
    );
  }, []);

  const remove = useCallback((variantId: string) => setStored((prev) => prev.filter((l) => l.variantId !== variantId)), []);

  const value = useMemo<CartState>(() => {
    const lines = hydrate(stored);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      setQuantity,
      remove,
    };
  }, [stored, isOpen, add, setQuantity, remove]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

/** For components that may render outside the provider (e.g. the styleguide). */
export function useCartOptional() {
  return useContext(CartContext);
}
