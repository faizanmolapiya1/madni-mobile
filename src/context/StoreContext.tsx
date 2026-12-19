import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product } from '../types/product';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'info';
}

export interface DemoOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: {
    name: string;
    variantLabel: string;
    colorName: string;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: DemoOrder[];
  toasts: ToastMessage[];
  accountOpen: boolean;
  setAccountOpen: (open: boolean) => void;
  addToCart: (product: Product, variantId?: string, colorName?: string, quantity?: number) => void;
  removeFromCart: (productId: string, variantId: string, colorName: string) => void;
  updateCartQuantity: (productId: string, variantId: string, colorName: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  wishlistCount: number;
  recordDemoOrder: (order: DemoOrder) => void;
  showToast: (text: string, type?: 'success' | 'info') => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'madni_mobile_cart_v1';
const WISHLIST_STORAGE_KEY = 'madni_mobile_wishlist_v1';
const ORDERS_STORAGE_KEY = 'madni_mobile_orders_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<DemoOrder[]>(() =>
    readStorage<DemoOrder[]>(ORDERS_STORAGE_KEY, [])
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota issues
    }
  }, [orders]);

  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const addToCart = (
    product: Product,
    variantId?: string,
    colorName?: string,
    quantity = 1
  ) => {
    const resolvedVariantId = variantId || product.variants[0]?.id || 'default';
    const resolvedColor = colorName || product.colors[0]?.name || 'Standard';

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.variantId === resolvedVariantId &&
          item.colorName === resolvedColor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [
        ...prev,
        {
          productId: product.id,
          variantId: resolvedVariantId,
          colorName: resolvedColor,
          quantity,
        },
      ];
    });

    showToast(`Added ${product.name} to cart`, 'success');
  };

  const removeFromCart = (productId: string, variantId: string, colorName: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variantId === variantId &&
            item.colorName === colorName
          )
      )
    );
    showToast('Removed item from cart', 'info');
  };

  const updateCartQuantity = (
    productId: string,
    variantId: string,
    colorName: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId, colorName);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.variantId === variantId &&
        item.colorName === colorName
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string, productName?: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(
          productName ? `Removed ${productName} from wishlist` : 'Removed from wishlist',
          'info'
        );
        return prev.filter((id) => id !== productId);
      }
      showToast(productName ? `Saved ${productName} to wishlist` : 'Saved to wishlist', 'success');
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const recordDemoOrder = (order: DemoOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        toasts,
        accountOpen,
        setAccountOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartCount,
        wishlistCount,
        recordDemoOrder,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
