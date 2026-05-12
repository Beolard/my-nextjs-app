"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Product } from "@/Type";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Toast {
  id: number;
  message: string;
}

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]); // <-- multiple toasts

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    await addToCart({
      productId: product!._id,
      name: product!.username,
      price: product!.price,
      image: product!.image,
      quantity: 1,
    });

    const toastId = Date.now();
    setToasts((prev) => [...prev, { id: toastId, message: "✅ Added to cart!" }]);

    // Remove toast after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 3000);
  };

  if (loading) return <p className="text-center py-20 text-gray-500">Loading...</p>;
  if (!product) return <p className="text-center py-20 text-gray-500">Product not found</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-24 mt-24 relative">
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 flex flex-col gap-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-slide-in"
          >
            {toast.message}
          </div>
        ))}
      </div>

      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-700 hover:text-yellow-500 transition mb-6"
      >
        <ArrowLeft size={20} /> Go Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex flex-col items-center">
          <div className="w-full h-[380px] rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
            <img
              src={product.image}
              alt={product.username}
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800 mb-4">{product.username}</h1>
            {product.description && (
              <p className="text-gray-600 text-base mb-6 leading-relaxed">{product.description}</p>
            )}
            <p className="text-3xl font-bold text-gray-900 mb-6">
              ₦{product.price.toLocaleString()}
            </p>

            <button
              onClick={handleAddToCart}
              className="bg-yellow-300 hover:bg-yellow-400 outline-none w-full py-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-lg transition"
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Optional animation CSS */}
      <style jsx>{`
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
        @keyframes slide-in {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
