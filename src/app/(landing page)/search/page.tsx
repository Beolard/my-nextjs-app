"use client";

import { useEffect, useState } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import axios from "axios";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/Type";

export default function SearchResultsPage() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [query, setQuery] = useState(searchParams.get("query") || "");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const currentQuery = searchParams.get("query") || "";
    setQuery(currentQuery);

    const fetchProducts = async () => {
      if (!currentQuery) {
        setProducts([]);
        return;
      }

      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/search?query=${encodeURIComponent(currentQuery)}`
        );
        setProducts(res.data.products || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [pathname, searchParams]);

  return (
    <div className="p-4 mt-28">
      <h1 className="text-xl font-semibold mb-4">
        Search results for "{query}"
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} {...product} />
          ))}
        </div>
      ) : (
        <p className="text-gray-700">
          No products found for "{query}". Please try a different search.
        </p>
      )}
    </div>
  );
}
