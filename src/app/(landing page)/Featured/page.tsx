"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/Type";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

export default function FeaturedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products/featured");
        if (!res.ok) throw new Error("Failed to fetch products");

        const data = await res.json();
        const productsData: Product[] = data.products || [];
        setProducts(productsData);
        setFilteredProducts(productsData);

        const uniqueCategories: string[] = Array.from(
          new Set(
            productsData
              .map((p) => p.category)
              .filter((cat): cat is string => typeof cat === "string")
          )
        );

        setCategories(["All", ...uniqueCategories]);
      } catch (err) {
        console.error(err);
        setError("Unable to load products 😔");
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setDropdownOpen(false);

    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  };

  if (loading) return <p className="p-6 text-gray-600">Loading...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

 return (
  <div className="px-6 sm:px-10 py-16 mt-24">
    
    {/* Back Navigation */}
    <div className="flex items-center gap-2 mb-4 text-sm ">
      <a href="/" className="flex items-center text-blue-600 hover:underline">
        ←Go Back  Home
      </a>
      
    </div>

 <h1 className="text-center mb-10"> Featured Products</h1>

    {/* Category Filter - Pills */}
    <div className="flex gap-3 flex-wrap mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleCategorySelect(cat)}
          className={`px-4 py-2 rounded-full text-sm border transition-all ${
            selectedCategory === cat
              ? "bg-blue-600 text-white border-blue-600 shadow-sm"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>

    {/* Products Grid */}
    {filteredProducts.length === 0 ? (
      <p className="text-gray-500">No products available for this category.</p>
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
