"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import jsPDF from "jspdf";

interface OrderItem {
  product: string;
  name: string;       // FIXED
  quantity: number;
  price: number;
}

interface ShippingInfo {
  fullName: string;
  address: string;
  city: string;
  state: string;
  phone?: string;
}

interface Order {
  _id: string;
  user: { name: string };   // FIXED
  items: OrderItem[];
  total: number;
  shippingInfo: ShippingInfo;
  paymentMethod: string;
  status: string;
}

const OrderSuccessPage: React.FC = () => {
  const params = useParams();
  const id = params.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${id}`);
      const data = await res.json();
      if (res.ok) setOrder(data.order);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchOrder();
  }, [id]);

  const handlePrint = () => window.print();

  const handleDownloadPDF = () => {
    if (!order) return;
    const doc = new jsPDF();

    doc.setFontSize(50);
    doc.setTextColor(200);
    doc.text("DOYKAY PHARMACY", 35, 150, { angle: 45, opacity: 0.1 });

    doc.setFontSize(18);
    doc.text("DOYKAY PHARMACY", 105, 25, { align: "center" });

    doc.setFontSize(22);
    doc.text("Order Receipt", 105, 40, { align: "center" });

    doc.setFontSize(14);
    doc.text(`Order ID: ${order._id}`, 20, 55);
    doc.text(`Customer: ${order.user.name}`, 20, 65);
    doc.text(
      `Shipping: ${order.shippingInfo.fullName}, ${order.shippingInfo.address}, ${order.shippingInfo.city}, ${order.shippingInfo.state}`,
      20,
      75
    );
    if (order.shippingInfo.phone) doc.text(`Phone: ${order.shippingInfo.phone}`, 20, 85);

    doc.text(`Payment Method: ${order.paymentMethod}`, 20, 100);

    doc.text("Items:", 20, 115);
    let y = 127;

    order.items.forEach((item) => {
      doc.text(
        `${item.name} x${item.quantity}  - ₦${(item.price * item.quantity).toLocaleString()}`,
        20,
        y
      );
      y += 10;
    });

    doc.setFontSize(16);
    doc.text(`Total: ₦${order.total.toLocaleString()}`, 20, y + 10);

    doc.save(`order_${order._id}.pdf`);
  };

  if (loading) return <p className="text-center mt-20">Loading order...</p>;
  if (!order) return <p className="text-center mt-20">Order not found.</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6 relative">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10 text-6xl font-bold text-gray-300 select-none -z-10 rotate-12">
        DOYKAY PHARMACY
      </div>

      <div className="bg-white shadow-xl rounded-2xl w-full max-w-3xl p-10 border border-gray-200 relative">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-wide">
            DOYKAY PHARMACY
          </h1>
        </div>

        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center shadow">
            <span className="text-green-600 text-5xl">✓</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mt-4">
            Order Successful!
          </h1>
          <p className="text-gray-600 mt-2 text-center">
            Thank you, <span className="font-semibold">{order.user.name}</span>.  
            Your order has been placed successfully.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Order Details</h2>
            <p className="text-gray-700">Order ID: <span className="font-medium">{order._id}</span></p>
            <p className="text-gray-700">Payment Method: <span className="font-medium">{order.paymentMethod}</span></p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Shipping Information</h2>
            <p className="text-gray-700">{order.shippingInfo.fullName}</p>
            <p className="text-gray-700">{order.shippingInfo.address}</p>
            <p className="text-gray-700">{order.shippingInfo.city}, {order.shippingInfo.state}</p>
            {order.shippingInfo.phone && <p className="text-gray-700">Phone: {order.shippingInfo.phone}</p>}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">Items</h2>
            <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
              <thead className="bg-gray-200 text-gray-800">
                <tr>
                  <th className="py-2 px-4 text-left">Item</th>
                  <th className="py-2 px-4 text-center">Qty</th>
                  <th className="py-2 px-4 text-right">Price</th>
                  <th className="py-2 px-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {order.items.map((item) => (
                  <tr key={item.product} className="border-t">
                    <td className="py-2 px-4">{item.name}</td>
                    <td className="py-2 px-4 text-center">{item.quantity}</td>
                    <td className="py-2 px-4 text-right">₦{item.price.toLocaleString()}</td>
                    <td className="py-2 px-4 text-right">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <p className="text-xl font-bold text-gray-800">
              Total: ₦{order.total.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 shadow transition"
          >
            Print Receipt
          </button>

          <button
            onClick={handleDownloadPDF}
            className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 shadow transition"
          >
            Download PDF
          </button>

          <Link
            href="/"
            className="bg-yellow-400 text-black py-2 px-6 rounded-lg hover:bg-yellow-500 shadow transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
