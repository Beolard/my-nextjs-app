"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { Product } from "@/Type";

export const SearchDropdown = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ✅ Fetch live suggestions when user types
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/search?query=${encodeURIComponent(query)}`
        );
        setSuggestions(res.data.products || []);
      } catch (err) {
        console.error("Error fetching suggestions:", err);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300); // debounce API calls
    return () => clearTimeout(timeoutId);
  }, [query]);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // ✅ Handle Enter / search icon click
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?query=${encodeURIComponent(query.trim())}`);
    setShowDropdown(false);
  };

  // ✅ Navigate to product details page
  const handleSuggestionClick = (id: string) => {
    // small delay prevents hydration/touchpad issues
    setTimeout(() => {
      router.push(`/Products/${id}`);
      setShowDropdown(false);
    }, 120);
  };

  return (
    <div className="relative w-full max-w-md mx-auto" ref={dropdownRef}>
      <form
        onSubmit={handleSearch}
        className="bg-gray-100 flex items-center justify-between rounded-xl p-2 w-full"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          placeholder="Search for products..."
          className="flex-1 bg-transparent outline-none focus:ring-0 px-2"
        />
        <div className="h-7 w-px bg-gray-300 mx-2"></div>
        <button
          type="submit"
          className="text-gray-600 hover:text-black transition-colors"
          disabled={loading}
        >
          {loading ? "..." : <FontAwesomeIcon icon={faMagnifyingGlass} />}
        </button>
      </form>

      {/* ✅ Dropdown suggestions */}
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute z-50 w-full bg-white border border-gray-200 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
          {suggestions.map((product) => (
            <div
              key={product._id}
              onClick={() => handleSuggestionClick(product._id)}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
            >
              <img
                src={product.image || "/placeholder.png"}
                alt={product.name}
                className="w-10 h-10 object-cover rounded"
              />
              <span className="text-sm">{product.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* ✅ No result message */}
      {showDropdown && !loading && query.trim() && suggestions.length === 0 && (
        <div className="absolute z-50 w-full bg-white border border-gray-200 rounded-md mt-1 p-2 text-gray-500">
          No products found
        </div>
      )}
    </div>
  );
};
