"use client";

import { useEffect, useState, useCallback } from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/Type";

function normalize(str?: string) {
  if (!str) return "";
  return String(str).toLowerCase().trim();
}

export default function SupermarketPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [subcategories, setSubcategories] = useState<string[]>([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("All");
  const [sortOption, setSortOption] = useState<string>("default");

  // ✅ Fetch supermarket products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products/supermarket");
        if (!res.ok) throw new Error("Failed to fetch supermarket products");

        const data = await res.json();
        const productsData: Product[] = data.products || [];

        console.debug("[Supermarket Fetch] count:", productsData.length);
        console.debug("[Supermarket Fetch] sample:", productsData.slice(0, 5));

        setProducts(productsData);
        setFilteredProducts(productsData);

        // Extract unique subcategories (keeping display format)
        const mapNormalizedToDisplay = new Map<string, string>();
        for (const p of productsData) {
          const raw = p.subcategory ?? "";
          const norm = normalize(raw);
          if (!norm) continue;
          if (!mapNormalizedToDisplay.has(norm)) {
            mapNormalizedToDisplay.set(norm, String(raw).trim());
          }
        }

        const uniqueOrdered = Array.from(mapNormalizedToDisplay.values());
        setSubcategories(["All", ...uniqueOrdered]);
        console.debug("[Supermarket Subcategories]:", ["All", ...uniqueOrdered]);
      } catch (err) {
        console.error(err);
        setError("Unable to load supermarket products 😔");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ✅ Handle subcategory selection
  const handleSelectSubcategory = useCallback(
    (sub: string) => {
      if (selectedSubcategory === sub) {
        setSelectedSubcategory("All");
      } else {
        setSelectedSubcategory(sub);
      }
    },
    [selectedSubcategory]
  );

  // ✅ Filter & sort logic
  useEffect(() => {
    console.debug("[Supermarket Filter] triggered:", {
      selectedSubcategory,
      sortOption,
      productsCount: products.length,
    });

    let filtered = [...products];

    if (selectedSubcategory && selectedSubcategory !== "All") {
      const targetNorm = normalize(selectedSubcategory);
      filtered = filtered.filter((p) => normalize(p.subcategory) === targetNorm);
    }

    switch (sortOption) {
      case "A-Z":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "Z-A":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [selectedSubcategory, sortOption, products]);

  // ✅ Sanity check: reset subcategory if missing
  useEffect(() => {
    if (selectedSubcategory !== "All" && subcategories.length > 0) {
      const found = subcategories.some(
        (s) => normalize(s) === normalize(selectedSubcategory)
      );
      if (!found) {
        console.debug("[Supermarket Sanity] resetting subcategory to All");
        setSelectedSubcategory("All");
      }
    }
  }, [subcategories, selectedSubcategory]);

  // ✅ UI States
  if (loading)
    return (
      <p className="p-6 text-gray-600 text-center">
        Loading supermarket products...
      </p>
    );
  if (error)
    return <p className="p-6 text-red-600 text-center">{error}</p>;

  return (
    <div className="px-6 sm:px-10 py-16 mt-24">
      {/* Go Back Home */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <a href="/" className="flex items-center hover:underline">
          ← Go Back Home
        </a>
      </div>

      {/* Page Title */}
      <h1 className="text-center mb-10 font-semibold text-3xl">
        Supermarket Products
      </h1>

      {/* Subcategory Buttons */}
      {subcategories.length > 1 && (
        <div className="flex gap-3 flex-wrap justify-center mb-6">
          {subcategories.map((sub) => (
            <button
              key={sub}
              onClick={() => handleSelectSubcategory(sub)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                selectedSubcategory === sub
                  ? "bg-yellow-300 border-yellow-200 shadow-sm"
                  : "bg-white border-gray-300 hover:bg-gray-100"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      )}

      {/* Sorting Dropdown */}
      <div className="flex justify-center mb-8">
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 outline-none focus:ring-yellow-300"
        >
          <option value="default">Sort By</option>
          <option value="A-Z">Name: A → Z</option>
          <option value="Z-A">Name: Z → A</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

      {/* ✅ Products Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center">
          No supermarket products available.
        </p>
      ) : (
        <div
          key={`${normalize(selectedSubcategory)}-${sortOption}`}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
        >
          {filteredProducts.map((p) => (
            <ProductCard key={p._id ?? p.name} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}
