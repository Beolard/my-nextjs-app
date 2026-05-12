"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import axios from "axios";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  total: number;
  loading: boolean;
  addToCart: (item: CartItem) => Promise<void>;
  updateCartItem: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  fetchCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const API_URL = "http://localhost:5000/api/cart";
const userId = "guest123";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  // Helper: calculate total
  const calculateTotal = (items: CartItem[]) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  // FETCH CART
  const fetchCart = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API_URL}/${userId}`);

      const items = res.data.items || [];

      setCartItems(items);
      setTotal(calculateTotal(items));
    } catch (err: any) {
      console.error("FETCH CART ERROR:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  // NOTIFY (for navbar updates etc.)
  const notifyCartUpdate = () => {
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // ADD TO CART
  const addToCart = async (item: CartItem) => {
    try {
      if (!item.productId) {
        throw new Error("Invalid product ID");
      }

      await axios.post(`${API_URL}/add`, {
        userId,
        productId: item.productId, 
        name: item.name,
        price: item.price,
        quantity: item.quantity || 1,
        image: item.image,
      });

      await fetchCart();
      notifyCartUpdate();
    } catch (err: any) {
      console.error("ADD CART ERROR:", err.response?.data || err.message);
    }
  };

  // UPDATE CART ITEM
  const updateCartItem = async (productId: string, quantity: number) => {
    try {
      if (!productId) return;
      if (quantity < 1) return;

      await axios.put(`${API_URL}/update`, {
        userId,
        productId: productId,
        quantity,
      });

      await fetchCart();
      notifyCartUpdate();
    } catch (err: any) {
      console.error("UPDATE CART ERROR:", err.response?.data || err.message);
    }
  };

  // REMOVE ITEM
  const removeFromCart = async (productId: string) => {
    try {
      if (!productId) return;

      await axios.delete(`${API_URL}/remove`, {
        data: {
          userId,
          productId: productId,
        },
      });

      await fetchCart();
      notifyCartUpdate();
    } catch (err: any) {
      console.error("REMOVE CART ERROR:", err.response?.data || err.message);
    }
  };

  // CLEAR CART
  const clearCart = async () => {
    try {
      await axios.delete(`${API_URL}/clear`, {
        data: { userId },
      });

      setCartItems([]);
      setTotal(0);
      notifyCartUpdate();
    } catch (err: any) {
      console.error("CLEAR CART ERROR:", err.response?.data || err.message);
    }
  };

  // FETCH ON LOAD (ONLY HERE — not in pages)
  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        total,
        loading,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};