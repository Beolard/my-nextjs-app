"use client";
import { useEffect, useState } from "react";

export default function ReadProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin");
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <p className="p-4 text-gray-600">Loading products...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Products</h1>

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <div
              key={p._id}
              className="border rounded-xl shadow-sm overflow-hidden bg-white"
            >
              {/* Product Image */}
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <p className="text-gray-400">No image</p>
                )}
              </div>

              {/* Product Details */}
              <div className="p-3">
                <h2 className="font-semibold text-lg">{p.name}</h2>
                <p className="text-gray-600 truncate">{p.description}</p>
                <p className="text-gray-600">₦{p.price}</p>
                <p className="text-gray-500 text-sm">{p.category}</p>
                <p className="text-gray-500 text-sm">{p.subcategory}</p>

                {/* Optional: display flags */}
                <div className="flex gap-2 mt-2 text-xs">
                  {p.isFeatured && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                      Featured
                    </span>
                  )}
                  {p.isBestsellers && (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                      Bestseller
                    </span>
                  )}
                </div>

                {/* Product ID (helpful for Update/Delete) */}
                <p className="text-[10px] text-gray-400 mt-3">
                  ID: {p._id}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
