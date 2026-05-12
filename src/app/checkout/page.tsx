"use client";

import React, { useEffect, useState, ChangeEvent } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Script from "next/script";

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface ShippingInfo {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  notes?: string;
}

declare global {
  interface Window {
    PaystackPop?: any;
  }
}

const CheckoutPage: React.FC = () => {
  const { cartItems, total, clearCart } = useCart();
  const { token, user } = useAuth();
  const router = useRouter();

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    phone: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [paystackLoaded, setPaystackLoaded] = useState(false);

  // Protect page: redirect to login if not logged in
  useEffect(() => {
    if (!token) {
      router.push("/login?redirect=/checkout");
      return;
    }

    if (user) {
      setShippingInfo({
        fullName: user.username || "",
        email: user.email || "",
        address: "",
        city: "",
        state: "",
        phone: "",
        notes: "",
      });
    }
  }, [token, user, router]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (!token) {
      alert("Please login first");
      router.push("/login?redirect=/checkout");
      return;
    }

    if (!paystackLoaded || !window.PaystackPop) {
      alert("Payment system is still loading. Please wait a moment.");
      return;
    }

    const emptyFields = Object.entries(shippingInfo).filter(
      ([key, value]) => key !== "notes" && !value.trim()
    );

    if (emptyFields.length > 0) {
      alert("Please fill all required fields");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
      email: shippingInfo.email,
      amount: total * 100,
      currency: "NGN",
      ref: `ref-${Date.now()}`,
      onClose: () => alert("Payment cancelled."),
      callback: (response: any) => {
        setLoading(true);

        fetch("http://localhost:5000/api/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            user: user?._id,
            items: cartItems.map((item) => ({
              product: item.productId,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
            })),
            total,
            shippingInfo,
            paymentReference: response.reference,
            paymentMethod: "Paystack",
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.order?._id) {
              clearCart();
              router.push(`/order-success/${data.order._id}`);
            } else {
              alert(
                "Order creation failed: " + (data.message || "Unknown error")
              );
            }
          })
          .catch((err) => {
            console.error(err);
            alert("Something went wrong while creating your order.");
          })
          .finally(() => setLoading(false));
      },
    });

    handler.openIframe();
  };

  if (!token) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Redirecting to login...
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        Your cart is empty. <Link href="/">Go shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-8 relative">
      {/* Load Paystack Script */}
      <Script
        src="https://js.paystack.co/v1/inline.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("Paystack script loaded");
          setPaystackLoaded(true);
        }}
        onError={() => {
          console.error("Failed to load Paystack script");
          alert(
            "Failed to load payment system. Please refresh the page and try again."
          );
        }}
      />

      {loading && (
        <div className="absolute inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-yellow-400 border-b-4"></div>
        </div>
      )}

      <div className="mb-6">
        <Link href="/" className="text-blue-600 hover:underline">
          ← Back to Shopping
        </Link>
      </div>

      <h1 className="text-4xl font-bold text-gray-900 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shipping Information */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-2xl font-semibold mb-4">Shipping Information</h2>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={shippingInfo.fullName}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={shippingInfo.email}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={shippingInfo.phone}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={shippingInfo.address}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={shippingInfo.city}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={shippingInfo.state}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
          <textarea
            name="notes"
            placeholder="Order Notes (optional)"
            value={shippingInfo.notes}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          />
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-md h-fit space-y-4">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

          <div className="flex flex-col gap-2">
            {cartItems.map((item: CartItem) => (
              <div key={item.productId} className="flex justify-between text-lg">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₦{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between font-semibold text-xl border-t pt-4">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePayment}
            disabled={!paystackLoaded || loading}
            className={`w-full bg-yellow-300 hover:bg-yellow-400 text-black font-semibold py-3 rounded-lg transition mt-4 ${
              !paystackLoaded || loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading
              ? "Processing..."
              : !paystackLoaded
              ? "Loading Payment..."
              : "Pay Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

