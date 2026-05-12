"use client";

import React, { useState } from "react";

const ORDER_STAGES = ["Paid", "Processing", "Shipped", "Delivered"];

interface ShippingInfo {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  phone?: string;
}

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  status: string;
  shippingInfo: ShippingInfo;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
}

const TrackOrderPage: React.FC = () => {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async () => {
    if (!orderId || !email) {
      setError("Please enter both Order ID and Email.");
      return;
    }

    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const res = await fetch(`/api/orders/track/${orderId}?email=${email}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to fetch order.");
        setLoading(false);
        return;
      }

      setOrder(data.order);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while tracking the order.");
    } finally {
      setLoading(false);
    }
  };

  const renderProgress = () => {
    if (!order) return null;
    const currentStageIndex = ORDER_STAGES.indexOf(order.status);

    return (
      <div className="mt-6">
        {ORDER_STAGES.map((stage, index) => {
          const isCompleted = index <= currentStageIndex;
          return (
            <div key={stage} className="flex items-center mb-2">
              <div
                className={`w-5 h-5 rounded-full mr-3 ${
                  isCompleted ? "bg-yellow-400" : "bg-gray-300"
                }`}
              ></div>
              <span className={`${isCompleted ? "font-bold" : "font-normal"}`}>
                {stage}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">Track Your Order</h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6 space-y-4">
        <input
          type="text"
          placeholder="Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="w-full p-3 border rounded"
        />
        <input
          type="email"
          placeholder="Email used for order"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded"
        />
        <button
          onClick={handleTrack}
          disabled={loading}
          className="w-full bg-yellow-300 hover:bg-yellow-400 text-black font-semibold py-3 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Tracking..." : "Track Order"}
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>

      {order && (
        <div className="bg-gray-50 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-2">Order ID: {order._id}</h2>
          <p>
            <strong>Status:</strong> {order.status}
          </p>
          <p>
            <strong>Total:</strong> ₦{order.total.toLocaleString()}
          </p>
          <p>
            <strong>Payment Method:</strong> {order.paymentMethod}
          </p>

          <h3 className="mt-4 font-semibold">Shipping Info</h3>
          <p>{order.shippingInfo.fullName}</p>
          <p>
            {order.shippingInfo.address}, {order.shippingInfo.city},{" "}
            {order.shippingInfo.state}
          </p>
          {order.shippingInfo.phone && <p>Phone: {order.shippingInfo.phone}</p>}

          <h3 className="mt-4 font-semibold">Items Ordered</h3>
          <ul className="list-disc list-inside">
            {order.items.map((item, index) => (
              <li key={index}>
                {item.name} × {item.quantity} — ₦{(item.price * item.quantity).toLocaleString()}
              </li>
            ))}
          </ul>

          <h3 className="mt-6 font-semibold">Order Progress</h3>
          {renderProgress()}
        </div>
      )}
    </div>
  );
};

export default TrackOrderPage;

