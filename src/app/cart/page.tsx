"use client";

import React, { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CartPage = () => {
  const { cartItems, total, updateCartItem, removeFromCart, clearCart, fetchCart, loading } = useCart();
  const router = useRouter();

  // Fetch cart only on mount
  useEffect(() => {
    fetchCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Loading your cart...
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4 mt-24">
        <p className="text-7xl mb-4 animate-bounce">🛒</p>
        <h2 className="text-3xl font-semibold text-gray-800">Your cart is empty</h2>
        <p className="text-gray-500 mt-2 mb-6">Browse products and add them to your cart!</p>
        <Link
          href="/"
          className="bg-yellow-300 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-lg transition"
        >
          ← Back to Shopping
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    router.push("/login?redirect=/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-6 flex items-center justify-between">
        Shopping Cart
        <Link href="/" className="text-sm text-gray-600 hover:text-gray-800 underline">
          ← Continue Shopping
        </Link>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* LEFT SIDE - CART ITEMS */}
        <div className="md:col-span-8 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.productId}
              className="flex flex-col md:flex-row items-center justify-between bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow gap-4"
            >
              <div className="flex items-center gap-4">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="rounded-lg object-contain border"
                  />
                )}

                <div>
                  <h2 className="font-semibold text-lg text-gray-900">{item.name}</h2>
                  <p className="text-gray-700">₦{item.price.toLocaleString()}</p>

                  {/* QUANTITY BUTTONS */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      className="px-3 py-1 bg-gray-200 rounded"
                      onClick={() => updateCartItem(item.productId, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>

                    <span className="font-medium">{item.quantity}</span>

                    <button
                      className="px-3 py-1 bg-gray-200 rounded"
                      onClick={() => updateCartItem(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <p className="font-semibold text-lg text-gray-900">
                  ₦{(item.price * item.quantity).toLocaleString()}
                </p>

                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="text-red-500 hover:text-red-600 transition font-medium text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE - SUMMARY */}
        <div className="md:col-span-4 bg-gray-50 p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Summary</h2>

          <div className="flex justify-between text-gray-700 mb-2">
            <span>Subtotal</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-gray-700 mb-4">
            <span>Shipping</span>
            <span>₦0</span>
          </div>

          <div className="flex justify-between font-semibold text-gray-900 text-xl border-t pt-4 mb-6">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-yellow-300 hover:bg-yellow-400 text-black font-semibold py-3 rounded-lg transition mb-2"
          >
            Sign in to Checkout
          </button>

          <button
            onClick={clearCart}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

