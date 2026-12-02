"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import {
  CartItem,
  ColorOption,
  Order,
  Product,
  ShippingAddress,
} from "@/types/store";

interface PlaceOrderPayload {
  shippingAddress: ShippingAddress;
  shippingMethod: "standard" | "express";
  paymentMethod: "card" | "express_pay" | "cod";
  paymentLast4: string;
  promoCode?: string;
  discountRate?: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  isHydrated: boolean;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  cartCount: number;
  cartSubtotal: number;
  toastMessage: string | null;
  addToCart: (
    product: Product,
    color: ColorOption,
    size: string,
    quantity?: number
  ) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (payload: PlaceOrderPayload) => Order;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  cart: "kaven_store_cart_v1",
  wishlist: "kaven_store_wishlist_v1",
  orders: "kaven_store_orders_v1",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const hydrateTimer = setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
        const savedWishlist = localStorage.getItem(STORAGE_KEYS.wishlist);
        const savedOrders = localStorage.getItem(STORAGE_KEYS.orders);
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
      } catch {
        // Ignore storage read errors
      } finally {
        setIsHydrated(true);
      }
    }, 0);
    return () => clearTimeout(hydrateTimer);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage write errors
    }
  }, [wishlist, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage write errors
    }
  }, [orders, isHydrated]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      color: ColorOption,
      size: string,
      quantity = 1
    ) => {
      const itemId = `${product.id}-${color.name}-${size}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.id === itemId);
        if (existing) {
          return prev.map((i) =>
            i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: color.image || product.image,
            selectedColor: color,
            selectedSize: size,
            quantity,
          },
        ];
      });
      setIsCartOpen(true);
      showToast(`Added ${product.name} (${size}) to bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        showToast(exists ? "Removed from saved items" : "Saved to wishlist");
        return next;
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload): Order => {
      const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const discount = payload.discountRate
        ? Number((subtotal * payload.discountRate).toFixed(2))
        : 0;
      const discountedSubtotal = Math.max(0, subtotal - discount);
      const shippingCost =
        payload.shippingMethod === "express"
          ? 18
          : discountedSubtotal >= 75
          ? 0
          : 8;
      const tax = Number((discountedSubtotal * 0.08).toFixed(2));
      const total = Number(
        (discountedSubtotal + shippingCost + tax).toFixed(2)
      );

      const orderNum = `KVN-${Math.floor(100000 + Math.random() * 900000)}`;
      const deliveryDate = new Date();
      deliveryDate.setDate(
        deliveryDate.getDate() + (payload.shippingMethod === "express" ? 2 : 5)
      );
      const estimatedDelivery = deliveryDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });

      const newOrder: Order = {
        id: orderNum,
        createdAt: new Date().toISOString(),
        status: "Confirmed",
        items: [...cart],
        subtotal,
        discount,
        promoCode: payload.promoCode,
        shippingCost,
        shippingMethod: payload.shippingMethod,
        tax,
        total,
        shippingAddress: payload.shippingAddress,
        paymentLast4: payload.paymentLast4,
        paymentMethod: payload.paymentMethod,
        estimatedDelivery,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      return newOrder;
    },
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      isHydrated,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      cartCount,
      cartSubtotal,
      toastMessage,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
      showToast,
    }),
    [
      cart,
      wishlist,
      orders,
      isHydrated,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      cartCount,
      cartSubtotal,
      toastMessage,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
