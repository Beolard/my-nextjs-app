"use client";

import { useEffect, useState, useCallback } from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/Type";

function normalize(str?: string) {
  if (!str) return "";
  return String(str).toLowerCase().trim();
}

export default function PharmacyPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [subcategories, setSubcategories] = useState<string[]>([]);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("All");
  const [sortOption, setSortOption] = useState<string>("default");

  // Fetch pharmacy products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products/pharmacy");
        if (!res.ok) throw new Error("Failed to fetch products");

        const data = await res.json();
        const productsData: Product[] = data.products || [];

        // DEBUG: show raw data shape
        console.debug("[fetchProducts] fetched count:", productsData.length);
        console.debug("[fetchProducts] sample:", productsData.slice(0, 5));

        setProducts(productsData);
        setFilteredProducts(productsData);

        // Extract unique subcategories safely and keep original case for labels
        const mapNormalizedToDisplay = new Map<string, string>();
        for (const p of productsData) {
          const raw = p.subcategory ?? "";
          const norm = normalize(raw);
          if (!norm) continue;
          // prefer first-seen display string (trimmed)
          if (!mapNormalizedToDisplay.has(norm)) {
            mapNormalizedToDisplay.set(norm, String(raw).trim());
          }
        }

        const uniqueOrdered = Array.from(mapNormalizedToDisplay.values());
        setSubcategories(["All", ...uniqueOrdered]);
        console.debug("[fetchProducts] subcategories:", ["All", ...uniqueOrdered]);
      } catch (err) {
        console.error(err);
        setError("Unable to load pharmacy products 😔");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // stable click handler
  const handleSelectSubcategory = useCallback((sub: string) => {
    // if user clicks same active button, toggle to All (optional UX)
    if (selectedSubcategory === sub) {
      setSelectedSubcategory("All");
    } else {
      setSelectedSubcategory(sub);
    }
  }, [selectedSubcategory]);

  // Filter & sort products — with logging for debugging
  useEffect(() => {
    console.debug("[filterEffect] triggered:", { selectedSubcategory, sortOption, productsCount: products.length });

    let filtered = [...products];

    if (selectedSubcategory && selectedSubcategory !== "All") {
      // normalize both sides
      const targetNorm = normalize(selectedSubcategory);
      filtered = filtered.filter((p) => {
        const subNorm = normalize(p.subcategory);
        return subNorm === targetNorm;
      });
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

    console.debug("[filterEffect] result count:", filtered.length);
    setFilteredProducts(filtered);
  }, [selectedSubcategory, sortOption, products]);

  // Safety: if selectedSubcategory no longer exists in subcategories (e.g. data changed), reset to All
  useEffect(() => {
    if (selectedSubcategory !== "All" && subcategories.length > 0) {
      const found = subcategories.some((s) => normalize(s) === normalize(selectedSubcategory));
      if (!found) {
        console.debug("[sanity] selectedSubcategory not found in subcategories -> resetting to All", selectedSubcategory);
        setSelectedSubcategory("All");
      }
    }
  }, [subcategories, selectedSubcategory]);

  if (loading)
    return (
      <p className="p-6 text-gray-600 text-center">
        Loading pharmacy products...
      </p>
    );
  if (error)
    return <p className="p-6 text-red-600 text-center">{error}</p>;

  return (
    <div className="px-6 sm:px-10 py-16 mt-24">
      {/* Go Back Home Link */}
      <div className="flex items-center gap-2 mb-4 text-sm">
        <a href="/" className="flex items-center hover:underline">
          ← Go Back Home
        </a>
      </div>

      {/* Page Title */}
      <h1 className="text-center mb-10 font-semibold text-3xl">
        Pharmacy Products
      </h1>

      {/* Subcategory Filter Buttons */}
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

   {/* Products Grid */}
{filteredProducts.length === 0 ? (
  <p className="text-gray-500 text-center">
    No products available for this selection.
  </p>
) : (
  // ✅ Key now depends on BOTH selectedSubcategory and sortOption
  <div
    key={`${normalize(selectedSubcategory)}-${sortOption}`}
    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
  >
    {filteredProducts.map((p) => (
      <ProductCard key={p._id} {...p} />
    ))}
  </div>
)}

    </div>
  );
}
