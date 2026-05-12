"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/Type";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

export default function NewArrivalsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [categories, setCategories] = useState<string[]>([]);
  const [subcategories, setSubcategories] = useState<string[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("All");

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products/newarrivals");
        if (!res.ok) throw new Error("Failed to fetch products");

        const data = await res.json();
        const productsData: Product[] = data.products || [];
        setProducts(productsData);
        setFilteredProducts(productsData);

        // Extract unique categories
        const uniqueCategories = Array.from(
          new Set(productsData.map((p) => p.category).filter(Boolean))
        );

        // Extract unique subcategories
        const uniqueSubcategories = Array.from(
          new Set(productsData.map((p) => p.subcategory).filter(Boolean))
        );

        setCategories(["All", ...uniqueCategories]);
        setSubcategories(["All", ...uniqueSubcategories]);
      } catch (err) {
        console.error(err);
        setError("Unable to load products 😔");
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, []);

  const applyFilters = (category: string, subcategory: string) => {
    let filtered = products;

    if (category !== "All") filtered = filtered.filter((p) => p.category === category);
    if (subcategory !== "All") filtered = filtered.filter((p) => p.subcategory === subcategory);

    setFilteredProducts(filtered);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    applyFilters(category, selectedSubcategory);
  };

  const handleSubcategorySelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const subcat = event.target.value;
    setSelectedSubcategory(subcat);
    applyFilters(selectedCategory, subcat);
  };

  if (loading) return <p className="p-6 text-gray-600">Loading...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="px-6 sm:px-10 py-16 mt-24">
      <div className="flex items-center gap-2 mb-4 text-sm ">
        <a href="/" className="flex items-center hover:underline">
          ← Go Back Home
        </a>
      </div>

      <h1 className="text-center mb-10 font-semibold text-3xl">New Arrivals</h1>

      {/* Category Filter (Pills) */}
      <div className="flex gap-3 flex-wrap justify-center mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategorySelect(cat)}
            className={`px-4 py-2 rounded-full text-sm border transition-all ${
              selectedCategory === cat
                ? "bg-yellow-300 border-yellow-300 shadow-sm"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Subcategory Dropdown */}
      {subcategories.length > 1 && (
        <div className="flex justify-center mb-8">
          <select
            value={selectedSubcategory}
            onChange={handleSubcategorySelect}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 outline-none focus:ring-yellow-300"
          >
            {subcategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Products */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center">No products available for this selection.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {filteredProducts.map((p) => (
            <ProductCard key={p._id} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}
